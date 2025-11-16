
const path = require("path");
const multer = require("multer");//check documentation npmjs.com/package/multer

//
const storage = multer.diskStorage({
    destination : function(req, file, cb){
        cb(null, 'uploads/')
    },
    filename : function(req, file, cb){
        cb(null, 
            file.fieldname + "_" + Date.now() + path.extname(file.originalname)
        )
    }
});

//file filter function
const checkFileFilter = (req, file, cb)=>{
    if (file.mimetype.startsWith('image')) {
        cb(null, true)
    }
    else{
        cb( new Error('Not an image, please upload an Image type'))
    }
}

//multer middleware
module.exports = multer({//check on documentation what multer accepts on npmjs.com/package/multer
    storage : storage,
    fileFilter : checkFileFilter,
    limits : {
        fileSize : 5 * 1024 * 1024 //this file will be limited to a size of 5mb which is 5 * 1024 * 1024
    }
})