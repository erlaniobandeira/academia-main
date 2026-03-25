const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost", // mantém localhost
  user: "root",
  password: "root",
  database: "academia",
  port: 3306
});

module.exports = pool.promise();