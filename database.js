
const mysql = require('mysql2');

const pool = mysql.createPool({
    host : 'localhost',
    user : 'root' ,
    password : 'root123',
    database : 'node_app',
    waitForConnections : true ,
    connectionLimit : 10 ,
    queueLimit : 0
});

pool.getConnection((err,connection) => {
    if(err){
        console.log('mysql connection error!',err.message);
    } else {
        console.log('mysql connect!!');
        connection.release();
    }
});

module.exports = pool.promise();


//Explaintion
//load mysql12 package
//create connection pool
//pool.getConnection((err,connection) ==> test one connection == if success relase connection
//module.exports = pool.promise() == >server ready to handle request without any callback