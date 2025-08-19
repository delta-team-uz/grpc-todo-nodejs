const Todo = require("../../models/todo");
const logger = require("../../config/logger")
const { NO_DOCUMENT } = require("../../config/status")
const CatchWrapDb = require("../../wrappers/db");

const namespace = "Storage.Todo";

const todoStorage = {
    Create: CatchWrapDb(`${namespace}.Create`, async (req) => {
        if (!req.text) {
            throw new Error("Text is required");
        }
        const todo = new Todo(req);
        await todo.save();
        return todo;
    }),
    GetAll: CatchWrapDb(`${namespace}.GetAll`, async () => {
        const todos = await Todo.find();
        return todos;
    }),
    Delete: CatchWrapDb(`${namespace}.Delete`, async (req) => {
        if (!req.id) {
            throw new Error("Id is required");
        }
        await Todo.findByIdAndDelete(req.id);
    }),
    Update: CatchWrapDb(`${namespace}.Update`, async (req) => {
        if (!req.id) {
            throw new Error("Id is required");
        }
        if (!req.text) {
            throw new Error("Text is required");
        }
        await Todo.findByIdAndUpdate(req.id, req);
        return {
            id: req.id,
            text: req.text,
        };
    }),

}

module.exports = todoStorage;