const jwt = require("jsonwebtoken");

const userAuthentication = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(" ")[1];
    console.log(token);
    
    //console.log(token);
    
    if(!token){
        return res.status(401).json({
            success : false,
            message : "access denied"
        });
    }
    try {
            const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
            console.log(decodedToken);
            
            req.userInfo = decodedToken;
            //console.log(userInfo);
            next();
    } catch (e) {
        return res.status(500).json({
            success : false,
            message : "we did not verify the user"
        });
    }
    

}

module.exports =  userAuthentication;