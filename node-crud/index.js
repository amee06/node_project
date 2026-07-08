const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root123",   // the password you set
    database: "node_crud"
});

db.connect((err) => {
    if (err) throw err;
    console.log("MySQL Connected!");
});

// ----- CREATE -----
app.post("/users", (req, res) => {       // 1. Handle POST request to /users
    const { name, email } = req.body;    // 2. Get name and email from request
    const sql = "INSERT ...";            // 3. SQL query string
    db.query(sql, [name, email], (err) => { // 4. Execute query with values
        if (err) throw err;              // 5. If error, stop everything
        res.send("User created!");       // 6. Send success message
    });
});

// ----- READ -----
app.get("/users", (req, res) => {   //handle request for read user by GET
    const sql = "SELECT * FROM users";  //sql query
    db.query(sql, (err, results) => {   //execute sql query
        if (err) throw err;     //throw error if occer
        res.json(results);      //if not show result
    });
});

// ----- UPDATE -----
app.put("/users/:id", (req, res) => {  //upadte exesting data by put
    const { id } = req.params;      //req.params store value from url (like id)
    const { name, email } = req.body;   //take name and email from body
    const sql = "UPDATE users SET name=?, email=? WHERE id=?";   //sql
    db.query(sql, [name, email, id], (err) => {     //execution
        if (err) throw err;
        res.send("User updated!");
    });
});

// ----- DELETE -----
app.delete("/users/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM users WHERE id=?";
    db.query(sql, [id], (err) => {
        if (err) throw err;
        res.send("User deleted!");
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
