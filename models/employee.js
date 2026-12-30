import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";
import User from "./user.js";
import Department from "./department.js";

const Employee = sequelize.define(
    'Employee',
    {
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            primaryKey:true,
            autoIncrement:true,
        },
        user_id:{
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        department_id:{
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        employee_code:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        designation:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        mobile_no:{
            type:DataTypes.STRING(255),
            allowNull:false,
        },
        joining_date:{
            type:DataTypes.DATE,
            allowNull:false,
        },
        status:{
            type:DataTypes.STRING(255),
            allowNull:false,
        }
    },
    {
        tableName:'employees',
        timestamps:true,
        createdAt:"created_at",
        updatedAt:"updated_at",
    }
);

Employee.belongsTo(User,{
    foreignKey:'user_id',
    as:'userDetails',
});

User.hasOne(Employee,{
    foreignKey:'user_id',
    as:"employee"
});

Department.hasMany(Employee,{
    foreignKey:'department_id',
    as:'employee',
});

Employee.belongsTo(Department,{
    foreignKey:'department_id',
    as:"departmentDetails",
});

export default Employee;