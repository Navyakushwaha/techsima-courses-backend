const service = require("./student.service");

// student Register Api
exports.studentRegister = async (req,res) => {
    try{
        const result = await service.studentRegister(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ message:error.message });
    }
};

// student Login Api------
exports.loginStudent = async (req,res) => {
    try{
        const result = await service.loginStudent(req.body);
        res.status(201).json(result);
    }catch (error) {
        res.status(400).json({message:error.message});
    }
};

// change Pawword Api------
exports.changePassword = async (req,res) =>{
    try{
        const {oldPassword, newPassword} =req.body;
        const studentId = req.student.studentId;
        const result = await service.changePassword({
            studentId,
            oldPassword,
            newPassword
        });
        res.status(201).json(result);
    } catch (error) {
        res.status(401).json({
            message: error.message,
        });
    }
};
