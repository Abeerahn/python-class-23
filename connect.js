var mysql = require("mysql2");//use my sql for mordern node versions
var connection = mysql.createConnection({
    host: "localhost", //XAMPP MySQL host
    user: "root", // defult XAMPP username
    password: "", //your created database
    database: "school"
});
connection.connect((err) => {
    if(err) throw err; 
    console.log("connected tom XAMPP MySQL!");

    var sql= 'CREATE TABLE IF NOT EXISTS Student(Student_ID INT AUTO_INCREMENT PRIMARY Key,Student_FirstName VARCHAR (255), Student_LastName VARCHAR(255),Student_City VARCHAR(255))';
connection.query(sql, (err, result) => {

if (err) throw err;

console.log("🎉 Table 'Student' created (if it didn't exist)");
});
});