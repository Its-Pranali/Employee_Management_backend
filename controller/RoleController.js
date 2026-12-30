import Role from "../models/role.js";
import { Op } from "sequelize";

export const getRole = async (req, res) => {
    try {
        const data = await Role.findAll();
        if (!data) {
            return res.status(404).json({
                success: false,
                message: "data not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Data found successfully",
            data: data,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
}

export const RoleCount = async (req, res) => {
    try{
        const totalCount = await Role.count({
            where:{
                status:{[Op.ne]:0}
            },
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

export const saveRole = async (req, res) => {
    try {
        const data = await Role.create(req.body);
        if (!data) {
            return res.status(404).json({
                success: false,
                message: "data not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Data saved successfully",
            data: data,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
}

export const updatedRole = async (req, res) => {
    try{
        const data = await Role.findByPk(req.params.id);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"Data not found",
            });
        }
        
        const {role_name, code, status} = req.body;
        data.role_name = role_name;
        data.code = code;
        data.status = status;

        await data.save();

        return res.status(200).json({
            success:true,
            message:"Role updated successfully",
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

export const deleteRole = async (req, res) => {
    try{
        const data = await Role.findByPk(req.params.id);
        if(!data){
            return res.status(404).json({
                success:false,
                message:"Data not found",
                data:data,
            });
        }
        data.status = 0 ;
        await data.save();

        return res.status(200).json({
            success:true,
            message:"Role deleted successfully",
        });
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error:error.message,
        });
    }
}
