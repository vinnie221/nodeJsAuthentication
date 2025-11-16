const jwt = require("jsonwebtoken");

const adminAuthentication = (req, res, next)=>{
    const headerToken = req.headers['authorization'];
    const token = headerToken && headerToken.split(" ")[1];
    console.log(token);
    

    if (!token) {
        return res.status(401).json({
            seccess : false,
            message : 'admin acess denied'
        });
    }

    try {
        const verifiedToken = jwt.verify(token, process.env.SECRET_KEY);
        console.log(verifiedToken);
        if(verifiedToken.role !== 'admin'){
            return res.status(401).json({
                success : false,
                message : 'user is not admin'
            })
            
        }
        
        
        
        next();
    } catch (e) {
        //console.log(e);
        
        return res.status(500).json({
            seccess : false,
            message : 'we could not verify admin token'
        });
    }

    

}

module.exports = adminAuthentication