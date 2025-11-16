
const express = require("express");
const { reqisterController, loginController, changePassword } = require("../controllers/auth_controller");
const userAuthentication = require("../middlewares/userAuth");

const router = express.Router();

//register
router.post('/register', reqisterController);

//login
router.post('/login', loginController);

//change password
router.post('/changepassword', userAuthentication, changePassword);

module.exports = router;