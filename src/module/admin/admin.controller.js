const service =require("./admin.service")

exports.login = async (req, res) => {
  try {
    const result = await service.loginAdmin(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//get Profile
exports.profile = async (req, res) => {
  try {
    const adminId = req.admin.adminId;
    const result = await service.getPofile({ adminId });
    res.status(200).json(result);
  } catch (error) {
    res.status(401).json({
      message: error.message,
    });
  }
};

// update Profile
exports.UpdateProfile=async(req,res)=>{
  try{
    const {adminId}=req.admin;
    const updateData=req.body;
    const result=await service.updateProgile(adminId,updateData)
    
    res.status(200).json(result)
  }catch(error){
    res.status(401).json({
      message:error.message,
    })
  }
}