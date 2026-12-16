import mongoose from "mongoose";
import Enquiry from "../models/enquiry.model.js";

export const createEnquiry = async (req, res) => {
  try {
    const { name, email, phone, courseInterest } = req.body;

  
    if (!name || !email || !phone || !courseInterest) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      courseInterest,
    });

    return res.status(201).json({
      message: "Enquiry submitted successfully",
      enquiry,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to submit enquiry",
      error: error.message,
    });
  }
};

export const getPublicEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({
      claimedBy: null,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Public enquiries fetched successfully",
      count: enquiries.length,
      enquiries,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch public enquiries",
      error: error.message,
    });
  }
};

export const claimEnquiry = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid enquiry ID",
      });
    }

    
    const enquiry = await Enquiry.findOneAndUpdate(
      { _id: id, claimedBy: null },
      { $set: { claimedBy: req.user._id } },
      { returnDocument: "after" },
    );

   
    if (!enquiry) {
      return res.status(409).json({
        message: "Enquiry already claimed or does not exist",
      });
    }

    return res.status(200).json({
      message: "Enquiry claimed successfully",
      enquiry,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to claim enquiry",
      error: error.message,
    });
  }
};

export const getMyEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({
      claimedBy: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "My enquiries fetched successfully",
      count: enquiries.length,
      enquiries,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch my enquiries",
      error: error.message,
    });
  }
};
