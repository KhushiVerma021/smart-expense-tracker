const Budget= require('../models/budget');

const createBudget= async(budgetData, user)=>{
    const existingBudget= await Budget.findOne({
        user: user._id,
        month: budgetData.month,
        year: budgetData.year,
    });

    if(existingBudget){
        throw new Error("Budget already exists for this month");

    }

    const budget= await Budget.create({
        amount: budgetData.amount,
        month: budgetData.month,
        year: budgetData.year,
        user: user._id,   
    });

    return{
        message:"Budget created successfully",
        budget,
    };
};

module.exports={
    createBudget,
}