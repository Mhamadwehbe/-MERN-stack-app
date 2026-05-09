import express from "express";
import {getExpenses, addExpenses, updateExpense, deleteExpense} from "../controller/expenseController.js"
import {auth} from "../middleware/auth.js";

const router = express.Router();

router.get("/",auth,getExpenses);
router.post("/", auth,addExpenses);
router.put("/id: ", auth, updateExpense);
router.delete("/id: ", auth, deleteExpense);

export default router;