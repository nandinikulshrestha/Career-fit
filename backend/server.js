const express=require("express");
const dotenv=require("dotenv");
const connectDB=require("./config/db");

dotenv.config();

const app=express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

const port=process.env.PORT||5000;
app.listen(port,()=>{
    console.log(`server is running at port: ${port}`);
    
})

