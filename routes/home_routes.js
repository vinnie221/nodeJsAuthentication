
const express = require("express");
const usersAuth = require('../middlewares/userAuth');

const router = express.Router();

router.get('/welcome', usersAuth, (req, res)=>{
    
    try {
        const {username, userId, role} = req.userInfo;
        res.status(200).json({
        message : "welcome to homepage",
        user : {
            Name : username,
            Id : userId,
            Role : role
        }
    });
    } catch (e) {
        res.status(500).json({
        message : "we could not map the user"
    });
    }
    
});

module.exports = router;
