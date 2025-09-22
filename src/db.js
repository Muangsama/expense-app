// src/db.js
import { Sequelize } from 'sequelize';


const {
DB_HOST = 'db',
DB_PORT = '3306',
DB_NAME = 'expense_db',
DB_USER = 'root',
DB_PASSWORD = 'password'
} = process.env;


export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
host: DB_HOST,
port: Number(DB_PORT),
dialect: 'mysql',
logging: false,
});