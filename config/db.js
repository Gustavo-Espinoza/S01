import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config({ path: './config/config.env' });
const database = mysql.createPool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

try {
    const connection = await database.getConnection();
    console.log("Connected to the database successfully");
    connection.release();   
} catch (error) {
    console.log("Database connection failed: ", error);
    process.exit(1);    
}

export default database;