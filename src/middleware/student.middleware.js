const jwt = require("jsonwebtoken");

module.exports=(req,res,next)=>{
    const studentHeader=req.headers.authorization;

    if(!studentHeader){
        return res.status(401).json({
            message:"Authorization token missing",
        })
    }
    const token=studentHeader.split(" ")[1];

    try{
        const decoded=jwt.verify(token,
         process.env.JWT_SECRET);
        req.student=decoded
        next();
    } catch(error){
        return res.status(401).json({
            message:"Invalid token",
        })
    }
}