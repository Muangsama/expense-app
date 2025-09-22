// src/models/Expense.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';


export const Expense = sequelize.define('Expense', {
id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
title: { type: DataTypes.STRING(200), allowNull: false },
amount: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
category: { type: DataTypes.STRING(100), allowNull: true },
}, {
tableName: 'expenses',
timestamps: true,
});