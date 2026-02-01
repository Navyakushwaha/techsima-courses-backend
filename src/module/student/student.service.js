const {  ObjectId} = require("mongodb");
const {getDB} = require("../../config/db");

const jwt = require("jsonwebtoken");

// student Register Api-----------
exports.studentRegister = async({name,email,password,address}) => {
  const db = getDB();
  const exists = await db.collection("Student").findOne({ email });

  if(exists) throw new Error("Email already exist");
  await db.collection("Student").insertOne({name,email,password,address});
  return { message: "Student register successfully..."};
};

// student Login Api----------
exports.loginStudent = async ({email,password}) => {
  const db = getDB();
  const findStudent = await db.collection('Student').findOne({email,password});

  if(!findStudent) throw new Error("Invalid credentials");
  const token = jwt.sign(
    { studentId : findStudent._id},
    process.env.JWT_SECRET,
    { expiresIn: "1d"}
  );

  return{ token };
}

// change password API--------
exports.changePassword=async({studentId,oldPassword,newPassword})=>{
  const db = getDB();
  const student = await db.collection('Student').findOne({_id:new ObjectId(studentId),password:oldPassword});
  if(!student) throw new Error('old password is inncorrect');
  await db.collection('Student').updateOne({_id:new ObjectId(studentId)}, {$set:{password:newPassword}});

  return {message:"Password updates successfully !"};
}
