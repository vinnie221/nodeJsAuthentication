
const express = require("express");
const adminAuthentication = require('../middlewares/adminAuth');
const usersAuth = require('../middlewares/userAuth');
const uploadMiddleware = require("../middlewares/upload_Middleware");
const { uploadImage } = require("../controllers/image_controller");
const { deleteImageController } = require("../controllers/auth_controller");

const router = express.Router();

router.post('/upload',usersAuth,adminAuthentication, uploadMiddleware.single('image'), uploadImage);
router.delete('/:id',usersAuth,adminAuthentication, deleteImageController);


module.exports = router