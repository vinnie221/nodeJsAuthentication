
const { uploadToCloudinary } = require("../helpers/cloudinaryHelper");
const Image = require("../models/image");
const fs = require("fs");


const uploadImage = async (req, res) => {
    try {
        //chack if file is missing in req obj
        if (!req.file) {
            return res.status(400).json({
                success : false,
                message : 'file is required, please include a file'
            })
        }

        //if file exists, upload to cloudinary
        const {url, publicId} = await uploadToCloudinary(req.file.path);


        //store the image url, publicId and the user who uploaded the image in the mongoDb
        const newlyUploadedImage = await new Image({
            url,
            publicId,
            uploadedBy : req.userInfo.userId
        });

        await newlyUploadedImage.save();

        //Delete file from local machine
        fs.unlinkSync(req.file.path);


        res.status(201).json({
            success : true,
            message : 'image uploaded successfully',
            image : newlyUploadedImage
        })
        
    } catch (error) {
        console.log(error);
        resizeBy.status(500).json({
            success : false,
            message : 'something went wrong, try again'
        });
        
    }
};

const fetchImages = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 2;
        const skip = (page - 1) * limit;

        const sortBy = req.query.sortBy || 'createdAt';
        const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
        const totalImages = await Image.countDocuments();
        const totalPages = Math.ceil(totalImages/limit);

        const sortObj = {};
        sortObj[sortBy] = sortOrder;


        const data = await Image.find().sort(sortObj).skip(skip).limit(limit);
        res.status(200).json({
            success : true,
            message : 'Images fetched',
            currentPage : page,
            totalPages : totalPages,
            totalImages : totalImages,
            data
        });
    } catch (error) {
         console.log(error);
        res.status(500).json({
            success : false,
            message : 'something went wrong fetching, try again'
        });
    }
}

module.exports = {
    uploadImage, fetchImages
}