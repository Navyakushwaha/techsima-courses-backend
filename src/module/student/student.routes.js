const express = require('express');
const router = express.Router();
const controller = require('./student.controller');
const VerifyStudent = require('../../middleware/student.middleware');

router.post('/register', controller.studentRegister);
router.post("/login", controller.loginStudent);
router.put('/change-password',VerifyStudent,controller.changePassword)

module.exports=router;