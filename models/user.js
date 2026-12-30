import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";
import Role from "./role.js";

const User = sequelize.define(
    'User',
    {
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            primaryKey:true,
            autoIncrement:true,
        },
        role_id:{
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        name:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        email:{
            type:DataTypes.STRING(255),
            allowNull:false,
            unique:true,
        },
        password:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        status:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
    },
    {
        tableName:'users',
        timestamps:true,
        createdAt:"created_at",
        updatedAt:"updated_at",
    }
);

User.belongsTo(Role,{
    foreignKey:'role_id',
    as:'roleName',
});

Role.hasMany(User,{
    foreignKey:'role_id',
    as:'users',
});

export default User;