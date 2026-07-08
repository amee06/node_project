const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
    host : process.env.DB_HOST ,
    user : process.env.DB_USER ,
    password : process.env.DB_PASS ,
    database : process.env.DB_NAME
});

db.connect((err) => {
    if(err){
        console.error("!!databse connection failed!!",err.message);
    } else {
        console.log("mysql connected successfully");
    }
});

module.exports = db;