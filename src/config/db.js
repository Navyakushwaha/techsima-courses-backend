const {MongoClient}=require('mongodb');
require("dotenv").config();

let db;

const connectDB=async()=>{
    const client= new MongoClient(process.env.MONGO_URL);
    await client.connect();
    db=client.db(); 
    console.log("database connected");
}

const getDB=()=>db;
module.exports={connectDB,getDB};

