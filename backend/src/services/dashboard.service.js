const Expense= require('../models/expense');
const getDashBoardData= async(user)=>{
    const expenses= await Expense.find({
        user:user._id,
    });
    const totalTransactions= expenses.length;
    const totalExpenses= expenses.reduce(
        (total,expense)=> total+ expense.amount,0
    );


    const currentDate= new Date();
    const currentMonth= currentDate.getMonth();
    const currentYear= currentDate.getFullYear();

    const thisMonthExpenses= expenses.filter((expense) => {
        const expenseDate= new Date(expense.date);
        return (
            expenseDate.getMonth()=== currentMonth && expenseDate.getFullYear===currentYear
        );
    });
    const thisMonthTotal= thisMonthExpenses.reduce((total,expense)=> total+expense.amount , 0);
    return {
        message:"Dashboard Service Working",
        totalExpenses,
        totalTransactions,
        thisMonthExpenses: thisMonthTotal,
    };
};


module.exports= {
    getDashBoardData,
};