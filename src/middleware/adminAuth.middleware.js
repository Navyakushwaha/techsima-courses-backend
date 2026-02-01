//middleware

const jwt =require("jsonwebtoken");

module.exports=(req, res,next)=>{
    const authHeader=req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({
            message:"Authorization token missing",
        })
    }
    const token=authHeader.split(" ")[1];
   
    try{
        const decoded=jwt.verify(token,
        process.env.ADMIN_JWT_SECRET);
        req.admin=decoded //adminId
        next();
    }catch(error){
        return res.status(401).json({
            message:"Invalid token",
        })
    }
}