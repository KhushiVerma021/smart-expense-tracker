const mongoose= require('mongoose');

const connectDB= async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected successfully")
    }
    catch(err){
        console.log("Database Connection Failed");
        console.log(err.message);
        process.exit(1);
    }
};

module.exports= connectDB;