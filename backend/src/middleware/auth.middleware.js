const jwt= require('jsonwebtoken');
const User= require('../models/user');


const protect= async(req,res,next)=>{
    try{
        if(
            req.headers.authorization && req.headers.authorization.startsWith("Bearer")
        ){
            console.log(req.headers.authorization);
            const token= req.headers.authorization.split(" ")[1];
            console.log(token);
            

            const decoded= jwt.verify(
                token, process.env.JWT_SECRET
            );
            console.log(decoded);
            const user= await User.findById(decoded.id);
            console.log(user);
            req.user=user;
            next();
        }
        else{
            return res.status(401).json({
                message:"Not Authorized, No Token",
            })
        }
    }
    catch(err){
        return res.status(401).json({
            message: "Not Authorized, Invalid Token",
        });

    };
};

module.exports= protect;