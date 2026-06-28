const Expense= require('../models/expense');
const createExpense= async(expenseData, user)=>{
    const expense= await Expense.create({
        amount:expenseData.amount,
        category: expenseData.category,
        description: expenseData.description,
        user: user._id,
    })
    return {
        message:"Expense service working",
        expense,
    };
}
const getUserExpenses= async(user)=>{
    const expenses=await Expense.find({
        user: user._id,
    });
    return{
        count: expenses.length,
        expenses,
    }
}


const updateUserExpense= async (expenseId, expenseData, user)=>{
    const expense= await Expense.findById(expenseId);
    if(!expense){
        throw new Error("Expense not found");
    }
    if(expense.user.toString()!= user._id.toString()){
        throw new Error("Not Authorized");
    }
    const updatedExpense= await Expense.findByIdAndUpdate(
        expenseId,
        expenseData,
        {
            new: true,
        }
    );
    return{
        message:"Expense Updated Succesfully",
        expense:updatedExpense,
    }
}

const deleteUserExpense= async(expenseId, user)=>{
    const expense= await Expense.findById(expenseId);
    if(!expense){
        throw new Error("Expense not found");
    }
    if(expense.user.toString()!= user._id.toString()){
        throw new Error("Not Authorized");
    }
    await Expense.findByIdAndDelete(expenseId);
    return {
        message:"Expense deleted successfully"
    };
};


module.exports={
    createExpense,
    getUserExpenses,
    updateUserExpense,
    deleteUserExpense,
}