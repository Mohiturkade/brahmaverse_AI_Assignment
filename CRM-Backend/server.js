
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import enquiryRouter from "./routes/enquiry.routes.js";


import authMiddleware from "./middlewares/auth.middleware.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRouter);

app.use("/api/enquiries", enquiryRouter);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "CRM Backend Server is running!"
    });
});


app.get("/api/test-protected", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Protected route accessed successfully",
        employee: req.user
    });
});

const PORT = process.env.PORT || 8000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
