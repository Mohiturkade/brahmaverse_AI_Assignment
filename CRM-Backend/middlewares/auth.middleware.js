
import jwt from "jsonwebtoken";
import Employee from "../models/employee.model.js";

const authMiddleware = async (req, res, next) => {
    try {
       
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. No token provided."
            });
        }

        const token = authHeader.split(" ")[1];

     
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

       
        const employee = await Employee.findById(decoded.id)
            .select("-password");

        if (!employee) {
            return res.status(401).json({
                message: "Employee not found."
            });
        }

        
        req.user = employee;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

export default authMiddleware;
