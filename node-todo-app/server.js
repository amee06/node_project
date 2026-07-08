const app = require("./app");
//const db = require("./db");
require("./Config/db"); 
const port = process.env.PORT;

app.listen(port , () => {
    console.log(`server is running on ${port}`);
});