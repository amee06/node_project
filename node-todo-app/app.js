const express = require("express");
//Frontend can call API freely

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

require("dotenv").config();
require("./Config/db"); 

const todoRoutes = require("./Routes/todoRoute");
app.use("/todos",todoRoutes);

const authRoutes = require("./Routes/authRoute");
app.use("/auth",authRoutes);


app.get("/",(req,res) => {
    res.send("API is running");
});


module.exports = app;



