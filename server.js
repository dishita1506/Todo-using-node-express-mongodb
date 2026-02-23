import express from "express";
import cors from "cors";
const app = express();
import todoRoute from "./routes/todoRoutes.js"
import dotenv from "dotenv";
dotenv.config();
import { connectDb } from "./config/db.js";
const PORT = process.env.PORT;

//middlewares
app.use(cors());
app.use(express.json());

//route
app.use("/", todoRoute)

//db connection
connectDb();

app.listen(PORT, () => {
    console.log("server started at port https://localhost:3000")
})