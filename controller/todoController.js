import mongoose from "mongoose";
import Todo from "../models/TodoModels.js";
export const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body
        //validation
        if (!title || title.trim == "") {
            return res.status(400).json({
                success: false,
                message: "Title is required"
            })
        }

        const todo = Todo.create({
            title,
            description
        })
        return res.status(201).json({
            success: true,
            message: "Todo created successfully!!",
            todo
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: err.message
        })
    }
}

export const getAllTodo = async (req, res) => {
    try {
        //Query params
        const { search, sort, page = 1, limit = 10 } = req.query;

        //Base query
        let query = {};

        //search by title
        if (search) {
            const searchTerm = search.trim();

            query.$or = [
                { title: { $regex: searchTerm, $options: "i" } },
                { description: { $regex: searchTerm, $options: "i" } }
            ];
        }

        //sorting
        let sortBy = {};
        if (sort === 'asc') {
            sortBy.createdAt = 1;
        }
        else {
            sortBy.createdAt = -1; //default
        }

        //pagination
        const skip = (page - 1) * limit

        const todos = await Todo.find(query)
            .sort(sortBy)
            .skip(skip)
            .limit(parseInt(limit));

        const totalTodos = await Todo.countDocuments(query);

        return res.status(200).json({
            success: true,
            message: "Successfully retrived list of todos",
            total: totalTodos,
            limit: Number(limit),
            data: todos
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: err.message
        })
    }
}
export const getTodoById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Id is not valid"
            })
        }
        const todo = await Todo.findById(id)
        if (!todo) {
            res.status(404).json({
                success: false,
                message: "Todo with this id not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Todo with this id found successfully!",
            data: todo
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error
        })
    }
}

export const updateTodoById = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;
        if (!title || title.trim() === '') {
            res.status(400).json({
                success: false,
                message: "Title is required its a bad request"
            })
        }
        const todo = await Todo.findByIdAndUpdate(
            id,
            { title, description },
            { new: true, runValidators: true } //--> to return the updated document
        );
        if (!todo) {
            res.status(404).json({
                success: false,
                message: "Todo with this id not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            data: todo
        })

    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server Error",
            error: error
        })
    }
}

export const toggleTodo = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Id is not valid"
            })
        }
        const todo = await Todo.findById(id);
        if (!todo) {
            res.status(404).json({
                success: false,
                message: "Todo with this id not found"
            })
        }
        todo.isCompleted = !todo.isCompleted
        todo.save();
        res.status(200).json({
            success: true,
            message: "isCompleted Toggled successfully",
            data: todo
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server Error",
            error: error
        })
    }
}

export const deleteTodoById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                success: false,
                message: "Invalid id"
            })
        }

        const todo = await Todo.findByIdAndDelete(id);
        if (!todo) {
            res.status(404).json({
                success: false,
                message: "Todo with this id not found !"
            })
        }
        res.status(200).json({
            success: true,
            message: 'Todo deleted successfully',
            data: todo
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server Error",
            error: error
        })
    }
}