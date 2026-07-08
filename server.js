const express = require('express');
const app = express();
const PORT = 3000;
const db = require('./database');

app.use(express.json());

//route
app.get('/',(req,res) => {
    res.send('SQL + Hello! My server is working');
});

app.get('/home',(req,res) => {
    res.send(` <h1>Welcome to My First Server! 🚀</h1>
        <p>Try these pages:</p>
        <ul>
        <li><a href="/users">User</a></li>
            <li><a href="/about">About Me</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/api">API Data</a></li>
        </ul>`);
});

// ============================================
// 4. CREATE OPERATION - POST /users
// ============================================

app.post('/users',async(req,res) => {
    console.log('create user request recive');
    console.log('📦 Full request body:', req.body);

    try{
        const {name,email,age,city} = req.body;

        if(!name || !email){
            return res.status(400).json({
                success : false,
                error : 'username or email is required'
            });
        }
        console.log('✅ Validation Passed!');

        //insert into dtabase
        console.log('💾 Inserting into database...');
        const [result] = await db.query(
            'insert into users(name,email,age,city) values (?,?,?,?)', [name,email,age || null,city || null]
        );

        console.log('✅ Database Insert Success!');
        console.log('   Inserted ID:', result.insertId);

        //get the created user
        const[newUser] = await db.query('select * from users where id = ?',[result.insertId]);

        res.status(201).json({
            success : true,
            message : 'user created successfully!!',
            userId : result.insertId,
            name : name,
            email : email
        });
    }

    catch(error) {
        res.status(500).json({
            success : false,
            error : 'server error : ' + error.message
        });

    }
});

// app.get('/about',(req,res) => {
//     res.send(`<h1>This is about page</h1><p>my first node.js server</p>`)
// });

// app.get('/contact', (req,res) => {
//     res.send(`<h1>This is contact page</h1> <p>Contact us for more detail</p>`);
// });

// app.get('/api', (req,res) => {
//    res.json({
//     message : 'This is JSON data!',
//     timestamp : new Date(),
//     status : 'working'
//    });
   
// });

app.listen(3000 , () => {
    console.log('Server star at localhost-3000');
    console.log('='.repeat(50));
    console.log('📚 TUTORIAL: CREATE OPERATION ONLY');
    console.log('='.repeat(50));
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log('');
    console.log('🎯 ENDPOINT TO TEST:');
    console.log('   POST http://localhost:3000/users');
    console.log('');
    console.log('📝 JSON to send:');
    console.log('   {"name": "Your Name", "email": "your@email.com"}');
    console.log('='.repeat(50));
    // console.log('✨ Try these:');
    // console.log('   • http://localhost:3000/about');
    // console.log('   • http://localhost:3000/contact');
    // console.log('   • http://localhost:3000/api');
});