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
const getUserExpenses= async(user,query)=>{
    const filter= {
        user: user._id,
    };
    // Search by Description
    if(query.search){
        filter.description= {
            $regex: query.search,
            $options:"i",
        };
    }
    //Filter by category
    if(query.category){
        filter.category= query.category;
    }

    //date filter
    if(query.from || query.to){
        filter.date={};
        if(query.from){
            filter.date.$gte= new Date(query.from);
        }
        if(query.to){
            filter.date.$lte= new Date(query.to);
        }
    }
    //sorting
    let sortOption={};
    if(query.sort==="amount"){
        sortOption.amount=1;
    }
    else if(query.sort==="date"){
        sortOption.date=-1;
    }

    const page= Number(query.page) || 1;
    const limit= Number(query.limit) || 10;
    const skip= (page-1) * limit;
    const expenses=await Expense.find(filter).sort(sortOption).skip(skip).limit(limit);
    return{
        page,
        limit,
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