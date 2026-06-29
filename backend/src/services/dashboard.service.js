const { getCategorySummary } = require('../controllers/dashboard.controller');

const mongoose= require('mongoose');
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

const getCategorySummaryData= async(user)=>{
    const summary= await Expense.aggregate([
        {
            $match : {
                user: new mongoose.Types.ObjectId(user._id),

            },

        },
        {
            $group : {
                _id: "$category",
                totalAmount: {
                    $sum: "$amount",
                },
            },
        },
        {
            $project:{
                _id: 0,
                category: "$_id",
                totalAmount: 1,
            },
        },
    ]);
    return {
        message: "Category Summary API Working",
        summary,
    };
};
const getMonthlySummaryData= async(user)=>{
    const summary= await Expense.aggregate([
        {
            $match:{
                user: new mongoose.Types.ObjectId(user._id),
            },
        },
        {
            $group: {
                _id:{
                    month:{
                        $month: "$date",
                    },
                },
                totalAmount:{
                    $sum:"$amount",
                },
            },
        },
        {
            $project:{
                _id:0,
                month:"$_id.month",
                totalAmount:1,
            },
        },
        {
            $sort:{
                month:1,
            },
        },
    ]);
    return summary;
}


module.exports= {
    getDashBoardData,
    getCategorySummaryData,
    getMonthlySummaryData,
};