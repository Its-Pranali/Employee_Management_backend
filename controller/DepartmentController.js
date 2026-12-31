import Department from "../models/department.js";
import { Op } from "sequelize";

export const getDepartment = async (req, res) => {
    try{
        const data = await Department.findAll();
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

export const departmentCount = async (req, res) => {
    try{
        const totalCount = await Department.count({
            where:{
                status:{[Op.ne]:0},
            }
        });

        return res.status(200).json({
            success:false,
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

export const saveDepartment = async (req, res) => {
    try{
        const data = await Department.create(req.body);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"Data not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"data saved successfully",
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

export const updateDepartment = async (req, res) => {
    try{
        const data = await Department.findByPk(req.params.id);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"Data not found",
            });
        }

        const {department_name, description, status} = req.body;
        data.department_name = department_name;
        data.description = description;
        data.status = status;

        await data.save();

        return res.status(200).json({
            success:true,
            message:"data updated successfully",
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

export const deleteDepartment = async (req, res) => {
    try{
        const data = await Department.findByPk(req.params.id);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"Data not found",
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