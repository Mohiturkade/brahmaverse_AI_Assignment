
import Employee from "../models/employee.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        
        const existingEmployee = await Employee.findOne({ email });

        if (existingEmployee) {
            return res.status(409).json({
                message: "Employee already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

       
        const employee = await Employee.create({
            name,
            email,
            password: hashedPassword
        });

        const token = jwt.sign(
            { id: employee._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

       
        return res.status(201).json({
            message: "Employee registered successfully",
            token,
            employee: {
                id: employee._id,
                name: employee.name,
                email: employee.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};


// login

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

    
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

       
        const employee = await Employee.findOne({
            email: email.toLowerCase().trim()
        });

        if (!employee) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // 3. Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            employee.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: employee._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

       
        return res.status(200).json({
            message: "Login successful",
            token,
            employee: {
                id: employee._id,
                name: employee.name,
                email: employee.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};


