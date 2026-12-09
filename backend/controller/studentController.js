
import Student from "../model/Student.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../logs/logger.js";

// 1. Register Student
export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, department, age, password } = req.body;

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(409).json({
                success: false,
                message: "Student already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            department,
            age,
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


// 3. Create Student
export const createStudent = async (req, res, next) => {
    try {
        const {
            name,
            email,
            department,
            age,
            password
        } = req.body;

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(409).json({
                success: false,
                message: "Student already exists"
            });
        }

        let imageUrl = "";
        let imagePublicId = "";

        // Image is optional
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            department,
            age,
            password: hashedPassword,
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

        res.status(200).json(student);

    } catch (error) {
        next(error);
    }
};


// 5. Login Student
export const loginStudent = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({ email })
            .select("+password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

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

        res.cookie("token", token, {
            httpOnly: true,
            secure:true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });

        logger.info("Student logged in successfully", {
            studentId: student._id,
            email: student.email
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
        if (req.body.password) {
            req.body.password = await bcrypt.hash(
                req.body.password,
                10
            );
        }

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
