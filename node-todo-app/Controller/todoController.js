const Todo = require("../Model/todoModel");

//create todo
exports.createTodo = (req, res, next) => {
    const {title} = req.body;
    const userId = req.user.id;

    //model function call
    Todo.creatTodo(title, userId , (err,result) => {
        if(err) return next(err);

        res.status(201).json({
            success : true ,
            message : "Todo created"
        });
    });
};

//get todo list
exports.getTodo = (req, res, next) => {
    const userId = req.user.id;

    Todo.getTodoByUser(userId , (err,result) => {
        if(err) return next(err);

        //json responce when query terminated 
        res.json({
            success : true ,
            result
        });
    });
};

//delete todo
exports.deleteTodo = (req, res, next) => {
    const userId = req.user.id;

    Todo.deleteTodo(userId , (err,result) => {
        if(err) return next(err);

        res.json({
            success : true ,
            message : "todo deleted"
        });
    });
};

//get all routes
exports.getAllTodos = (req, res, next) => {
    Todo.getAllTodo((err,result) => {
        if(err) return next(err);

        res.json({
            success : true ,
            result
        });
    });
};