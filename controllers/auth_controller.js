const User = require('../models/UserM');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cloudinary = require("../config/cloudinary");
const Image = require('../models/image');

//register controller
const reqisterController = async (req, res) => {
    try {
        const {userName, email, password} = req.body;

        const checkNewUser = await User.findOne({$or : [{userName}, {email}]});

        if(checkNewUser){
            return res.status(400).json({
                success : false,
                message : "userName or email already exists"
            });
        }

        //hash password
        const salt = await bcrypt.genSalt(10);

        const hashedPass = await bcrypt.hash(password, salt);

        const newUser = await new User({
            userName,
            email,
            password : hashedPass
        });

        await newUser.save();

        if(newUser){
            console.log('User created');
            res.status(200).json({
                success : true,
                message : 'user created'
            });
        }
        else{
            console.log('Unable to create user');
            res.status(500).json({
                success : false,
                message : 'unable to create user, something went wrong'
            });
        }
        
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success : false,
            message : "something went wrong"
        })
        
    }
}

//login controller
const loginController = async (req, res) => {
    try {
        const {userName, email, password} = req.body;

        const user =  await User.findOne({userName}) || await User.findOne({email});
        if (!user) {
            res.status(400).json({
                success : false,
                message : "invalid credentials"
            });
        }
        const pass = await bcrypt.compare(password, user.password);
        if (!pass) {
            res.status(400).json({
                success : false,
                message : "invalid credentials"
            });
        }

        //access token
        const accessToken = jwt.sign({
            userId : user._id,
            username : user.userName,
            role : user.role
        },process.env.SECRET_KEY, {expiresIn : "45m"});

        res.status(200).json({
            seccess : true,
            message : "LogIn successfully",
            accessToken
        });
        
        console.log("LogIn successfully");
        

        
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success : false,
            message : "something went wrong"
        });
        
    }
}

//change password
const changePassword = async (req, res) => {
    try {
        const userD = req.userInfo.userId;
        console.log(userD);
        

        //extract old and new password
        const {oldPassword, newPassword} = req.body

        //find looged in user
        const loggedUser = await User.findById(userD);

        if(!loggedUser){
            return res.status(400).json({
                success : false,
                message : 'User Not found'
            })
        };

        //check if the old password is correct
        const isPasswordMatching = await bcrypt.compare(oldPassword, loggedUser.password);

        if(!isPasswordMatching){
            return res.status(400).json({
                success : false,
                message : 'Old password is not correct'
            })
        };

        const salt = await bcrypt.genSalt(10);
        const newHashedPassword = await bcrypt.hash(newPassword, salt);

        loggedUser.password = newHashedPassword;
        await loggedUser.save();

        res.status(200).json({
                success : true,
                message : 'Password changed successfully'
            })


    } catch (e) {
        console.log(e);
        res.status(500).json({
            success : false,
            message : "something went wrong while changing password"
        });
    }
}

//delete image controller
const deleteImageController = async (req, res) => {
    try {
        const idOfImageToBeDeleted = req.params.id;
        const userPerformingDelete = req.userInfo.userId;

        const image = await Image.findById(idOfImageToBeDeleted);
        if(!image){
            return res.status(404).json({
                success : false,
                message : 'Image was not found'
            });
        }

        //check if image was uploaded by the user trying to delete the image
        if (userPerformingDelete !== image.uploadedBy.toString()) {
            return res.status(403).json({
                success : false,
                message : 'You are not authorized to delete this image'
            })
            
        }

        //delete this image first from cloudinary
        await cloudinary.uploader.destroy(image.publicId);

        //lastly delete the image from mongoDb
        await Image.findByIdAndDelete(idOfImageToBeDeleted);

        res.status(200).json({
            success : true,
            message : 'The Image was deleted succesfully'
        })

        
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success : false,
            message : "something went wrong while trying to delete image"
        });
    }
}



module.exports = {reqisterController, loginController, changePassword, deleteImageController};

//update npn   npm notice To update run: npm install -g npm@11.6.2



       
