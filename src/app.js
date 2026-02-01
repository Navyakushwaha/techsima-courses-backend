const express = require('express');
var cors = require('cors');
const path = require('path');
const studentRouter=require('./module/student/student.routes');
const adminRouter=require('./module/admin/admin.routes')

const app = express();
app.use(express.json());
app.use(cors());

app.use('/api/student',studentRouter);
app.use('/api/admin',adminRouter)

module.exports=app;