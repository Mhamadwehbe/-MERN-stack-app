import mongoose from "mongoose";

const expenseShema = new mongoose.Schema({
    title: {
        type: String
    },
    amount: {
        type: Number
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }


})

export default mongoose.model("Expense",  expenseShema);