const path = require("path");
const dotenv = require("dotenv").config({
  path: path.resolve(__dirname, "../../../.env"),
});
const mysql = require("mysql2");

const db = mysql
  .createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    port: process.env.DB_PORT,
  })
  .promise();

module.exports = db;
