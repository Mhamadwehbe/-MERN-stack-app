import Expense from "../models/expense.js";

export async function getExpenses(req,res) {
    const expenses = await Expense.find({ user : req.user.id });
    res.json(expenses);
    
}

export async function addExpenses(req,res) {
    const { title, amount } = req.body;

    const expense = await Expense.create({
        title,
        amount,
        user:req.user.id
    });
    res.status(201).json(expense);
}

export async function updateExpense(req,res) {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
        new:true,
    });
    res.json(expense);
}

export async function deleteExpense(req,res) {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({message: " Expense Deleted"});
    
}