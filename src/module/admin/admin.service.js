const { ObjectId } = require('mongodb');
const { getDB } =require("../../config/db");

const jwt = require('jsonwebtoken');

// admin Login------------
exports.loginAdmin = async({email,password,role})=>{
    const db = getDB();
    const findAdmin = await db.collection('admin').findOne({email,password,role});
    if(!findAdmin) throw new Error("Invalid credentials");
    const token = jwt.sign(
        { adminId: findAdmin._id},
        process.env.ADMIN_JWT_SECRET,
        { expiresIn: '1d'}
    );
    return {token};
}

// Get Profile-------------
exports.getPofile=async({adminId})=>{
    const db= getDB();
    const getProfile=await db.collection('admin').findOne({_id:new ObjectId(adminId)},{projection:{password:0}});
    if(!getProfile) throw new Error("Admin not found");
    return getProfile;
}

// Update Profile-------------
exports.updateProgile=async(adminId,updateData)=>{
  const db=getDB();
  const updateprofile=await db.collection('admin').updateOne({_id:new ObjectId(adminId)},{$set:updateData});
    if(updateprofile.matchedCount===0){
        throw new Error("Admin not found");
    }
    return{message:"Admin profile updated successfully",updateData:updateData}
}