import express from "express";
const route = express.Router();
import { createTodo, getAllTodo, getTodoById, updateTodoById, toggleTodo, deleteTodoById } from "../controller/todoController.js";

route.get("/", (req, res) => {
    res.send("server callded for todo")
})

//add-todo route
route.post("/add-todo", createTodo);

//get-all-todo route
route.get("/all-todos", getAllTodo);

//get todo by id
route.get("/todo/:id", getTodoById);

//update todo by id 
route.put("/todo/:id", updateTodoById)

//toggle todo status by id
route.patch("/todo/:id/toggle", toggleTodo)


//delete todo by id
route.delete("/todo/:id", deleteTodoById);

export default route
