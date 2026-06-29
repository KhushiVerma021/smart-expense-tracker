const { createExpense ,getUserExpenses ,updateUserExpense , deleteUserExpense}= require('../services/expense.services');
const addExpense= async(req,res)=>{
    try{
        const result= await createExpense(req.body, req.user);
        res.status(201).json(result);
    }
    catch(err){
        res.status(400).json({
            message: err.message,
        })
    };
};
const getExpense= async(req,res)=>{
    try{
        const expenses= await getUserExpenses(req.user, req.query);
        res.status(200).json(expenses);
    }
    catch(err){
        res.status(400).json({
            message: err.message,
        })
    }
}

const updateExpense= async (req,res) => {
    try{
        const result= await updateUserExpense(
            req.params.id, req.body, req.user
        );
        res.status(200).json(result);
    }
    catch(err){
        res.status(400).json({
            message:err.message,
        });
    }
};
const deleteExpense= async(req,res) =>{
    try{
        const result= await deleteUserExpense(
            req.params.id,
            req.user,
        );
        res.status(200).json(result);
    }
    catch(err){
        res.status(400).json({
            message:err.message,
        });
    }
};
module.exports={
    addExpense, 
    getExpense,
    updateExpense,
    deleteExpense,
}