import mongoose, { Schema } from "mongoose";
import User from "../models/User";

const incomeShema = new mongoose.Schema( 
    {
        Source: {
            type: String
        },
        amount: {
            type: Number
        },
        user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            }
    }
)

export default mongoose.model("Income", incomeShema);