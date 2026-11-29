const mongoose=require("mongoose");

const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MongoDB_Url);
        console.log(`DB is connected ${mongoose.connection.host}`);
        

    }catch(error){
        console.error(`DB is not connected`);
        process.exit(1);
        
    }
}

module.exports=connectDB;