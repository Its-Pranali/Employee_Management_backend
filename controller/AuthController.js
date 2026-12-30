import User from "../models/user.js";
import Role from "../models/role.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// export const getUser = async (req, res) => {
//     try {
//         const data = await User.findAll(req.user.id, {
//             include: [
//                 {
//                     model: Role,
//                     as: 'roleName',
//                     attributes: ["id", "name"]
//                 }
//             ]
//         });

//         if (!data) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found",
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Profile fetch successfully",
//             data: data,
//         });
//     }
//     catch (error) {
//         return res.status(500).json({
//             success: false,
//             error: error.message,
//         });
//     }
// }

export const getUser = async (req, res) => {
    try {
        // const data = await User.findByPk(req.user, {
        //     attributes: { exclude: ["password"] }, 
        //     include: [
        //         {
        //             model: Role,
        //             as: "roleName",
        //             attributes: ["id", "role_name"]
        //         }
        //     ]
        // });
        const data = await User.findAll();

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
};

export const register = async (req, res) => {
    try {
        const { role_id, name, email, password } = req.body;
        if (!role_id || !name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "role, name, email and password is required",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "password must be atleast 6 characters",
            });
        }

        const existingUser = await User.findOne({
            where: {
                email,
            }
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "this email is already exists",
            });
        }

        const hashPass = await bcrypt.hash(password, 10);

        const user = await User.create({
            role_id,
            name,
            email,
            password: hashPass,
            status: "1",
        });

        return res.status(201).json({
            success: false,
            message: "registered successfully",
            data: { id: user.id, name: user.name, email: user.email },
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email, !password) {
            return res.status(400).json({
                success: false,
                message: "email and password is required",
            });
        }

        const user = await User.findOne({
            where: {
                email,
            }
        });

        const isMatch = user && user.password && (await bcrypt.compare(password, user.password));

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email and password",
            });
        }

        if (user.status != "1") {
            return res.status(404).json({
                success: false,
                message: "this account is not activated",
            });
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d",
        });

        return res.status(200).json({
            success: true,
            message: "logging successfully",
            data: {
                token,
                user: { id: user.id, name: user.name }
            }
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
}


export const getProfile = async (req, res) => {
    try {
        // Get logged-in user's ID from middleware
        const user = await User.findByPk(req.user.id, {
            attributes: [
                "id",
                "name",
                "email",
                "status"
            ]
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message
        });
    }
};