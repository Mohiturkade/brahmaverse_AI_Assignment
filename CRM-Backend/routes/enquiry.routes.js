
import express from "express";

import {
    createEnquiry,
    getPublicEnquiries,
    claimEnquiry,
    getMyEnquiries
} from "../controllers/enquiry.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", createEnquiry);


router.get("/public", authMiddleware, getPublicEnquiries);

router.patch("/:id/claim", authMiddleware, claimEnquiry);

router.get("/my-enquiries", authMiddleware, getMyEnquiries);

export default router;



