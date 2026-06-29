const express= require('express');
const cors= require('cors');
const app= express();

const authRoutes= require('./routes/auth.routes');
const expenseRoutes= require('./routes/expense.routes');
const dashboardRoutes= require('./routes/dashboard.routes');
const budgetRoutes= require('./routes/budget.routes');

app.use(express.json());
app.use(cors());

app.get("/", (req, res)=>{
    res.send("Smart Expense Tracker is Working");
})

app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use("/api/budget", budgetRoutes);


module.exports= app;