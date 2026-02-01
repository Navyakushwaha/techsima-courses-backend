const adminController= require('./admin.controller');
const express = require('express')
const router=express.Router();
const VerifyAdmin= require('../../middleware/adminAuth.middleware')

router.post("/login",adminController.login);
router.get("/getProfile",VerifyAdmin,adminController.profile);
router.put('/updateProfile',VerifyAdmin,adminController.UpdateProfile);
module.exports=router