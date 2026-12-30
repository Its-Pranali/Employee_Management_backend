import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";


const Role = sequelize.define(
    'Role',
    {
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true,
        },
        role_name:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        code:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        status:{
            type:DataTypes.STRING(255),
            allowNull:false,
        }
    },
    {
        tableName:'roles',
        timestamps:true,
        createdAt:"created_at",
        updatedAt:"updated_at",
    }
);

export default Role;