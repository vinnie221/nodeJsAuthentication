//
const User = require("../models/UserM");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const registerController = async (req, res) => {
    
    const {userName, email, password} = req.body

    const userExists = await User.findOne({$or : [{userName}, {email}]});

    if (userExists) {
        return  res.status(400).json({
                success : false,
                message : "create a unique email or userName"
        });
        
    }
    
    const salt = bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(password, salt);

    const newUser = await new User({
        userName,
        email,
        password : hashedPass
    })
    await newUser.save();

    if (newUser) {
        console.log("new User Created");
        res.status(200).json({
            success : true,
            message : "new user created"
        });
        
    } else {
        res.status(500).json({
            success : false,
            message : "did not create user to db, something went wrong"
        });
    }
}

//login User
const loginController = async (req, res) => {
    try {
        
    } catch (e) {
        console.log(e);
        
    }
    const {userName, email, password} = req.body

    const userExists = await User.findOne({userName}) || await User.findOne({email});

    if(!userExists){
        return  res.status(500).json({
                success : false,
                message : "invalid credentials"
        });
    }

    const validPass = bcrypt.compare(password, userExists.password)
    if(!validPass){
        return res.status(400).json({
            success : false,
            message : "invalid credentials"
        });
    }

    const acessToken = jwt.sign({
        userId : userExists._id,
        userName : userExists.userName,
        role : userExists.role
    }, process.env.SECRET_KEY, {expiresIn : "15m"});

    res.status(200).json({
        success : true,
        message : "login succesfully",
        token : acessToken
    });





}

module.exports = {registerController, loginController}