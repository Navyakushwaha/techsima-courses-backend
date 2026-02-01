const app = require('./app');
const {connectDB} =require('./config/db');
require("dotenv").config();

connectDB().then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log("server runnig on port 5500")
    });
}).catch((err)=>{
    console.log("DB connection faild", err);
});
