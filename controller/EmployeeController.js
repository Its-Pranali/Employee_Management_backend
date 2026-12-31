import Employee from "../models/employee.js";
import Department from "../models/department.js";
import User from "../models/user.js";
import { Op } from "sequelize";

export const getEmployee = async (req, res) => {
    try{
        const data = await Employee.findAll({
            include:[
                {
                    model:User,
                    as:"userDetails",
                    attributes:["id","name"],
                },
                {
                    model:Department,
                    as:"departmentDetails",
                    attributes:["id","department_name"],
                }
            ]
        });

        if(!data){
            return res.status(404).json({
                success:false,
                message:"Data not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"Data found successfully",
            data:data,
        });
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
        });
    }
}

export const EmployeeCount = async (req, res) => {
    try{
        const totalCount = await Employee.count({
            where:{
              status:{[Op.ne]:0},
            }
        });

        return res.status(200).json({
            success:true,
            totalCount,
        });
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
        });
    }
}

export const searchEmployee = async (req, res) => {
    try{
        const search = String(req.query.search || "").trim();

        if(!search){
            return res.status(400).json({
                success:false,
                message:"Search value is required",
            });
        }

        const keyword = `%${search}%`;

        const data = await Employee.findAll({
            where:{
                status:{ [Op.ne]: 0 }, // hide soft-deleted employees
                [Op.or]:[
                    { employee_code:{ [Op.like]: keyword } },
                    { designation:{ [Op.like]: keyword } },
                    { mobile_no:{ [Op.like]: keyword } },
                    { "$userDetails.name$":{ [Op.like]: keyword } },
                    { "$departmentDetails.department_name$":{ [Op.like]: keyword } },
                ],
            },
            include:[
                { model:User, as:"userDetails", attributes:["id","name"] },
                { model:Department, as:"departmentDetails", attributes:["id","department_name"] },
            ],
        });

        return res.status(200).json({
            success:true,
            message:data.length ? "Data found successfully" : "No matching employees",
            data,
        });
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
        });
    }
}

export const saveEmployee = async (req, res) => {
    try{
        const data = await Employee.create(req.body);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"Data not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"Data saved successfully",
            data:data,
        });
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
        });
    }
}

export const updateEmployee = async (req, res) => {
    try{
        const data = await Employee.findByPk(req.params.id);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"Data not found",
                data:data,
            });
        }
        
        const {user_id, department_id, employee_code, designation, mobile_no, joining_date, status} = req.body;
        data.user_id = user_id;
        data.department_id = department_id;
        data.employee_code = employee_code;
        data.designation = designation;
        data.mobile_no = mobile_no;
        data.joining_date = joining_date;
        data.status = status;

        await data.save();

        return res.status(200).json({
            success:false,
            message:"Employee updated successfully",
            data:data,
        });
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
        });
    }
}

export const deleteEmployee = async (req, res) => {
    try{
        const data = await Employee.findByPk(req.params.id);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"data not found",
            });
        }

        data.status = 0;
        await data.save();

        return res.status(200).json({
            success:true,
            message:"Data deleted successfully",
            data:data,
        });
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
        });
    }
}