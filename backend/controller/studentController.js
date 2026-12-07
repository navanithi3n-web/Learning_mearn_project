
import Student from '../model/Student.js';
import { uploadToCloudinary } from '../utils/uploadToCloudinary.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import logger from '../logs/logger.js';

// 1. Register Student
export const registerStudent = async (req, res, next) => {
    try {
        const hashedPassword = await bcrypt.hash(
            req.body.password,
            10
        );

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            role: "student"
        });

        logger.info("Student registered successfully", {
            studentId: student._id
        });

        res.status(201).json({
            success: true,
            message: "Student registered successfully"
        });

    } catch (error) {
        next(error);
    }
};


// 2. Get All Students
export const getAllStudents = async (req, res, next) => {
    try {
        const students = await Student.find().select("-password");

        logger.info("All students fetched");

        res.status(200).json(students);

    } catch (error) {
        next(error);
    }
};


// 3. Create Student with Image
export const createStudent = async (req, res, next) => {
    try {
        let imageUrl = '';
        let imagePublicId = '';

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        const result = await uploadToCloudinary(req.file.buffer);

        imageUrl = result.secure_url;
        imagePublicId = result.public_id;

        const hashedPassword = await bcrypt.hash(
            req.body.password,
            10
        );

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            password: hashedPassword,
            age: req.body.age,
            imageurl: imageUrl,
            imagePublicId: imagePublicId
        });

        logger.info("Student added successfully", {
            studentId: student._id
        });

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            student: await Student.findById(student._id).select("-password")
        });

    } catch (error) {
        next(error);
    }
};


// 4. Get Student By ID
export const getStudentById = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student fetched", {
            studentId: student._id
        });

        res.status(200).json(student);

    } catch (error) {
        next(error);
    }
};


// 5. Login Student
export const loginStudent = async (req, res, next) => {
    try {
        const student = await Student.findOne({
            email: req.body.email
        }).select("+password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Check password
        const isMatch = await bcrypt.compare(
            req.body.password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Create JWT token
        const token = jwt.sign(
            {
                id: student._id,
                name: student.name,
                role: student.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Store token in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        logger.info("Student logged in successfully", {
            studentId: student._id,
            email:student.email
        });

        res.status(200).json({
            success: true,
            message: "Login successfully"
        });

    } catch (error) {
        next(error);
    }
};


// 6. Update Student By ID
export const updateStudentById = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        next(error);
    }
};


// 7. Delete Student By ID
export const deleteStudentById = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student deleted", {
            studentId: student._id
        });

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// 8. Get Student Profile
export const getProfile = async (req, res, next) => {
    try {
        const student = await Student.findById(req.user.id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        next(error);
    }
};
