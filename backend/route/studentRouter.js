
import express from "express";

import {
    getAllStudents,
    createStudent,
    getStudentById,
    updateStudentById,
    registerStudent,
    deleteStudentById,
    loginStudent,
    getProfile
} from "../controller/studentController.js";

import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

// Get all students
router.get("/", getAllStudents);

// Create student
router.post("/", upload.single("file"), createStudent);

// Register student
router.post("/register", registerStudent);

// Login student
router.post("/login", loginStudent);

// Get student profile
router.get("/profile", authMiddleware, getProfile);

// Get student by ID
router.get("/:id", getStudentById);

// Update student
router.put("/:id", updateStudentById);

// Delete student
router.delete("/:id", deleteStudentById);

// Upload image
router.post(
    "/upload",
    upload.single("file"),
    (req, res) => {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        res.status(200).json({
            message: "File uploaded successfully",
            file: req.file
        });
    }
);

export default router;



