const {
    register,
    login,
}= require('../services/auth.services');

const registerUser= async (req, res)=>{
    try{
        const result= await register(req.body);
        res.status(201).json(result);
    }
    catch(err){
        res.status(400).json({
            message: err.message,
        });
    }
};

const loginUser= async(req,res)=>{
    try{
        const result= await login(req.body);
        res.status(200).json(result);
    }
    catch(err){
        res.status(400).json({
            message: err.message,
        });
    }
};

module.exports= {
    registerUser,
    loginUser,
};