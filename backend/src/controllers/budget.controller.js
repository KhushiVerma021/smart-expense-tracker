const { createBudget }= require('../services/budget.service');

const addBudget= async(req, res)=>{
    try{
        const result= await createBudget(req.body, req.user);
        res.status(201).json(result);
    }
    catch(err){
        res.status(400).json({
            message: err.message,
        });
    }
};

module.exports= {
    addBudget,
}