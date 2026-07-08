const db = require("../Config/db");

//create todo
exports.creatTodo = (title,userId,callback) => {
    const sql = "insert into todos (title , userId) values (?,?)";
    db.query(sql,[title,userId],callback);
};

//get todo for logged in user
exports.getTodoByUser = (userId,callback) => {
    const sql = "select * from todos where user_id = ?";
    db.query(sql,[userId],callback);
};

//delete todo only admin can to this later
exports.deleteTodo = (id,callback) => {
    const sql = "delete from todos where id = ? ";
    db.query(sql,[id],callback); 
};

//Admin only
exports.getAllTodo = (callback) => {
    const sql = "Select * from todos"
}