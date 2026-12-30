import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Department = sequelize.define(
    'Department',
    {
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true,
        },
        department_name:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        description:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        status:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
    },
    {
        tableName:'departments',
        timestamps:true,
        createdAt:"created_at",
        updatedAt:"updated_at",
    }
);

export default Department;