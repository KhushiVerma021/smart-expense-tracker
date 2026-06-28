const { getDashBoardData}= require('../services/dashboard.service');
const getDashboard= async(req,res)=>{
    try{
        const result= await getDashBoardData(req.user);
        res.status(200).json(result);
        
    }
    catch(err){
        res.status(400).json({
            message: err.message,
        });
    }
};

module.exports={
    getDashboard,
};