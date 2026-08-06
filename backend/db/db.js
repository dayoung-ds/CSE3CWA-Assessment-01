const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const dbFile = process.env.DB_FILE || "./db/healthcoversim.db";
const absoluteDbPath = path.resolve(__dirname, "..", dbFile);

const db = new Database(absoluteDbPath);

const initSqlPath = path.join(__dirname, "init.sql");
const initSql = fs.readFileSync(initSqlPath, "utf8");

db.exec(initSql);

module.exports = db;
