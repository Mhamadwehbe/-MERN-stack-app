import mongoose from "mongoose";

const goalShema = new mongoose.Schema(
    {
        name: {
            type: String
        },
        amount: {
            type: Number
        },
        user : {
            type : mongoose.Schema.Types.ObjectId,
            ref: "User"
        }

    }
)

export default mongoose.model("Goal", goalShema)