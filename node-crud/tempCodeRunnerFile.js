app.put("/update/:id", (req,res) => {
    const { id } = req.params;
    const data = req.body;
    const sql = "update users set name = ? , email = ? where id = ?";
    db.query(sql, [data.name , data.email , id] , (err) => {
        if(err) throw err;
        res.send("User Updated!!");
    });
})