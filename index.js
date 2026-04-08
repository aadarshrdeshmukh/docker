const mysql = require('mysql2');

const connection = mysql.createConnection({
    host:"3.110.31.77",
    user:"appuser",
    password:"Password@123",
    database:"student_db",
});

connection.connect((err)=>{
    if(err){
        console.log("Error connecting to database", err);
        return;

    }
    console.log("Connected to database");
})