let mysql = require('mysql2');

let con = mysql.createConnection({
  host: "localhost",
  user: "***",
  password: "***",
  database: "***"
});

con.connect(function(e) {
  if (e) 
    throw e;
  
  con.query("SELECT * FROM customers", function (e, result) {
    if (e) 
        throw e;
    
    console.log(result);
  });
});

//con.end();