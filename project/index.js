//express : create the web server and handles routes
import express from 'express'

//MongoClient : allows us to connect and talk to MongoDb database
import { Collection, MongoClient , ObjectId} from 'mongodb';

//help to find public path which is directly read by browzer
import path from 'path'

//create express
const app = express();

//autometacally get full path of public folder
const PublicPath = path.resolve('public');

//make file in 'public' folder accessible directly in browzer and
//All files inside the public folder can be accessed directly from the browser.
app.use(express.static(PublicPath));

//tell express to use EJS template engine
//it let you allow to use js in html to make dynamic page
app.set("view engine",'ejs');

//database name
const dbName = "node-project";

//collection name like table name in mysql
const collectionName = "to-do";

//where mongo is running
const url = "mongodb://localhost:27017";

//create connection to db
const client = new MongoClient(url);


const connection = async () => {
    const connect = await client.connect(); //connect monogodb
    return await connect.db(dbName);
}

//this middleware parses form data from HTML forms
//make req.body like data avaiable
app.use(express.urlencoded({extended:false})); //middleware to run req.body

app.get("/", async(req,res) =>{
    // res.send("To do app");

    const db = await connection();
    const collect = db.collection(collectionName);
    //collect.find().toArray(): Gets ALL documents (tasks) from database
    const result = await collect.find().toArray();
    console.log(result);

    res.render("list",{result});
})

app.get("/add",(req,res) => {
    // res.send("add route");
    res.render("add");
})

app.get("/update",(req,res) => {
    // res.send("update route");
    res.render("update");
})

app.post("/update",(req,res) => {
    res.redirect("/");
})

app.post("/add", async(req,res) => {

    const db = await connection();
    const collect = db.collection(collectionName);
    // const result = collect.insertOne(req.body);

    const task = req.body.task;
    const desc = req.body.desc;
    await collect.insertOne({
        task : task,
        desc : desc
        
    });

    res.redirect("/");
})


app.get("/delete/:id", async(req,res) =>{

    const db = await connection();
    const collect = db.collection(collectionName);
    const result = await collect.deleteOne({_id:new ObjectId(req.params.id)});

    if(result) {
        res.redirect("/");
    } else {
        res.send("something went wroung");
    }
})

app.get("/update/:id", async(req,res) => {
    const db = await connection();
    const collect = db.collection(collectionName);
    const result = await collect.findOne({_id:new ObjectId(req.params.id)});
    console.log(result);
    
    if(result){
        res.render("update",{ result });
    } else {
        res.send("something went wroung");
    }
})

app.post("/update/:id", async(req,res) => {
    const db = await connection();
    const collect = db.collection(collectionName);

    const filter = {_id: new ObjectId(req.params.id)};

    const updateData = {
        $set:
        {
            task:req.body.task,
            desc:req.body.desc
        }
    };
    const result = collect.updateOne(filter,updateData);

    if(result){
        res.redirect("/");
    } else {
        res.send("try again");
    }
})

app.post("/multiDelete",async (req,res) => {
    const db = await connection();
    const collect = db.collection(collectionName);
    console.log(req.body.selectedTask);

    let selectedTask = undefined;
    if(Array.isArray(req.body.selectedTask)){
        selectedTask = req.body.selectedTask.map((id) => new ObjectId(id));
    } 
    else {
        //for delete multipal ids in from of array use => map
        selectedTask = [new ObjectId(req.body.selectedTask)];
    }
        console.log(selectedTask);

        const result = await collect.deleteMany({
            _id : { $in:selectedTask }
        });

        if(result){
            res.redirect("/");
        } else {
            res.send("something wroung");
        }
    
   


})

app.listen(3200, () => {
    console.log("Server is running on localhost:3200");
});







//QUESTIONS & ANSWER

//Q.1 HOW PUBLIC FOLDER CONNECTS TO APP
//ANSWER
//Without express.static() browser cant access that folder
//with express.static() browser can access all file of public folder
//so that never put sensitive file(password, apis) in public folder
//static file are served quickly without processing through routes
//use this like .css which affect to whole app not any security data loss

//QUESTION : 2 WHAT IS EXPRESS.URLENCODED() AND WHY WE USE ?
//ANSWER
//it parsing data so that we can access data form browser like req.body
//with this req.body get error undefined
//{extended : false} = simple parsing lie(buy+milk)
//{extended : true} = complex parsing(nested object)


//QUESTION 3 : WHAT IS ASYNC/AWAIT AND WHAT HAPPEND WITHOUT THIS
//ANSWER WITH EXAMPLE CODE
//pp.get("/", (req,res) => {
//     const db = connection();  // ❌ No await!
//     const collect = db.collection         (collectionName);
//     const result = collect.find().toArray();  // ❌ No await!
    
//     console.log(result);  // Promise { <pending> } ❌
//     res.render("list", {result});  // Sends empty array!
// });

// What actually happens:
// 1. Line 2: Starts connecting to DB (takes 100ms)
// 2. Line 3: Tries to use DB before connection! ❌
// 3. Line 4: Starts fetching data (takes 50ms)
// 4. Line 6: Logs "Promise { <pending> }" - not the data!
// 5. Line 7: Renders page with NO data
// 6. 150ms later: Data finally arrives, but too late! 😢

//WITH ASYNC/AWAIT
// app.get("/", async(req,res) => { 
//  ✅ "async" marks function as async

//     const db = await connection(); 
// ✅ "await" waits for connection

//const collect = db.collection(collectionName);
//const result = await collect.find().toArray();  
// ✅ Waits for data
    
//console.log(result);  // [{task: "Buy milk"}, ...] ✅
//     res.render("list", {result});  // Renders with data! ✅
// });

// What happens:
// 1. Line 2: Waits 100ms for DB connection
// 2. Line 4: Waits 50ms for data
// 3. Line 6: Logs actual data
// 4. Line 7: Renders page WITH data


//RULES FOR ASYNC/AWAIT
//1. every await needs an async in parent function
//2.await pauses the function until the promise(data/process) resolves
//3.without asynce you can't use await

