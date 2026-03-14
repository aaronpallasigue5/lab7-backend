import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config(); // Mahalaga ito para gumana ang process.env

export const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD, // Ito ang kailangang makita sa screenshot!
  database: process.env.DB_NAME
});