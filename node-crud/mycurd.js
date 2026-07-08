const express = require("express"); //manager
const mysql = require("mysql2"); //database assistent
const app = express(); //our site where all performed

app.use(express.json()); //make app to rread json data

//database connection
const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "root123",
    database : "node_crud"
});

//check that db is connected or not
db.connect((err) =>{
    if(err) throw err;
    console.log("MySql connected!!");
});

//create
app.post("/create",(req,res) => {
    const data = req.body;
    const sql = "insert into users (name,email) values (?,?)";
    db.query(sql,[data.name,data.email] , (err) => {
        if (err) throw err;
        res.send("User done");
    });
});

//read
app.get("/read",(req,res) => {
    const sql = "select * from users";
    db.query(sql , (err,results) => {
        if(err) throw err;
        res.json(results);
    });
});

//update
app.put("/update/:id", (req,res) => {
    console.log("UPDATE ROUTE HIT");
    const { id } = req.params;
    const data = req.body;
    const sql = "update users set name = ? , email = ? where id = ?";
    db.query(sql, [data.name , data.email , id] , (err) => {
        if(err) throw err;
        res.send("User Updated!!");
    });
});

//delete
app.delete("/delete/:id", (req,res) => {
    const { id } = req.params;
    console.log("delete route hit");
    const sql = "delete from users where id = ?";
    db.query(sql , [id] , (err) => {
        if(err) throw err;
        res.send("User deleted");
    });
});


//start server
app.listen(3000, () => {
    console.log("server is running");
})
