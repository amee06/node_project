const db = require("../Config/db");

 exports.createUser = (name, email, hashedPassword, callback) => {
    const sql = "insert into users(name,email,password) values (?,?,?) ";
    db.query(sql,[name,email,hashedPassword],callback);
 }

 exports.findByEmail = (email,callback) => {
    const sql = "select * from users where email = ?"
    db.query(sql,[email],callback);
 }