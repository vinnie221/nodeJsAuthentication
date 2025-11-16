
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    userName : {
        type : String,
        required :[true, 'userName title is required'],
        trim : true,
        unique : true
    },
    email : {
        type : String,
        required :[true, 'Email is required'],
        trim : true,
        unique : true,
        lowercase : true
    },
    password : String,
    role : {
        type : String,
        enum : ['user', 'admin'],//only allows 'user' or 'admin' roles
        default : 'user'
    },
    createdAt : {
        type : Date,
        default : Date.now
    }
}, {timestamps : true});

module.exports = mongoose.model('Users', UserSchema);