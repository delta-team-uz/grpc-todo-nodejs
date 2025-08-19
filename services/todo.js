const Todo = require("../models/todo.js")
const CatchWrapService = require("../wrappers/service");
const todoStorage = require("../storage/mongo/todo");

const namespace = "Storage.Todo";

const todoService = {
    CreateTodo: CatchWrapService(`${namespace}.Create`,todoStorage.Create),
    GetAllTodo: CatchWrapService(`${namespace}.GetAll`,todoStorage.GetAll),
    DeleteTodo: CatchWrapService(`${namespace}.Delete`,todoStorage.Delete),
    UpdateTodo: CatchWrapService(`${namespace}.Update`,todoStorage.Update),
}

module.exports = todoService;
