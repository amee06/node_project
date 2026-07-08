const express = require("express");
const router = express.Router();

const todoController = require("../Controller/todoController");
const protect = require("../Middleware/authMiddleware");
const adminOnly = require("../Middleware/roleMiddleware");

//user route
router.post("/create",protect,todoController.createTodo);
router.get("/mytodos",protect,todoController.getTodo);
router.delete("/delete",protect,todoController.deleteTodo);

//admin route
router.get("/allRoute",protect,adminOnly,todoController.getAllTodos);

module.exports = router;