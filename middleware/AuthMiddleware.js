import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "authorization token is required",
            });
        }

        const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Invalid authorization format",
            });
        }

        const decode = jwt.verify(
            token,
            process.env.JWT_SECRET,
        );

        req.user = decode;
        next();
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Invalid or Expired token",
        });
    }
}

