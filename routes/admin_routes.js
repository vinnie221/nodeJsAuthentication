
const express = require('express');
const adminAuthentication = require('../middlewares/adminAuth');
const usersAuth = require('../middlewares/userAuth');

const router = express.Router();

router.get('/users', usersAuth, adminAuthentication, (req, res)=>{

    res.status(200).json({
        success : true,
        users : [{name : "vinnie", phone : "0745"}, {name : "jere", phone : "0720"}]
    })
});

module.exports = router;