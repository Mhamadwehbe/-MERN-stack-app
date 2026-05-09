import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "../routes/authRoutes.js";
import expenseRoutes from "../routes/exprenseRoutes.js";
import incomeRoutes from "../routes/incomeRoutes.js";
import goalRoutes from "../routes/goalRoutes.js"

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000

app.use("/api/auth", authRoutes);
app.use("/api/incomes", incomeRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/goals", goalRoutes);

mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log("connected to mongoDB");
    app.listen(PORT, () => {
        console.log("Server is running on PORT: " + PORT)
    })
}).catch((err) => {
    console.log(err)
    console.log("failed to connect to mongo db")
})

// app.use("/api/auth", authRoutes);
// app.use("/api/incomes", incomeRoutes);
// app.use("/api/expenses", expenseRoutes);
// app.use("/api/goals", goalRoutes);






