import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
        },
        description: {
            type: String,
            default: ""
        },
        isCompleted: {
            type: Boolean,
            default: false
        }

    },
    { timestamps: true } //--> by default give us created at and updated at
)

export default mongoose.model("todos", todoSchema) //--> todos is name of collection

//schema -- its used for validation
//model -- will actually connect with database here collection name todos is created by default