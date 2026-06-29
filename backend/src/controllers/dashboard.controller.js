const { getDashBoardData , getCategorySummaryData , getMonthlySummaryData}= require('../services/dashboard.service');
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

const getCategorySummary= async(req, res)=>{
    try{
        const result= await getCategorySummaryData(req.user);
        res.status(200).json(result);
    }
    catch(err){
        res.status(500).json({
            message: err.message,
        });
    }
};
const getMonthlySummary= async(req, res)=>{
    try{
        const result= await getMonthlySummaryData(req.user);
        res.status(200).json(result);
    }
    catch(err){
        res.status(500).json({
            message: err.message,
        });
    };
};

module.exports={
    getDashboard,
    getCategorySummary,
    getMonthlySummary,
};