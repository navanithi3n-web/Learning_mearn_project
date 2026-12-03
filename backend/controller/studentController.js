import Student from '../model/Student.js'
import { uploadToCloudinary } from '../utils/uploadToCloudinary.js'
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";


export const registerStudent = async (req, res, next) => {
    try {const hashedPassword = await bcrypt.hash(req.body.password, 10);
         const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            role: "student"});
        res.status(201).json({ message: "Student registered successfully", student });
    } catch (error) {
        next(error);
    }
};

export const getAllStudents = async (req, res, next) => {
    try {const students = await Student.find();
        res.status(200).json(students);
    } catch (error) { 
        next(error);
    }
}

export const createStudent = async (req, res, next) => {
   try{
        let imageUrl = '';
        let imagePublicId = '';
        if(req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;}
        else{return res.status(400).json({message:"No file uploaded"})}
        const student = await Student.create({
                name: req.body.name,
                email: req.body.email,
                department: req.body.department,
                age: req.body.age,
                imageurl: imageUrl,
                impagePublicId: imagePublicId})
        res.status(201).json({message:"Student created successfully",student})
        if(!student){return res.status(400).json({message:"Student not created"})}
    }catch(error){next(error)}
}
export const getStudentById = async (req, res, next) => {
    try {const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
}
export const loginStudent = async (req,res)=>
{
try{
    const student =await Student.findOne({
        email: req.body.email
    }).select("+password");

if(!student)
{
  return res.status(404).json({
    message :"Student not found"
  });
}
// check password
const isMatch = await bcrypt.compare(
    req.body.password,
    student.password);
// crete the token 
const token= jwt.sign(
{id:student._id,
name:student.name,
role:student.role},
process.env.JWT_SECRET,
{expiresIn:"1d"}
);
// store httponly
res.cookie("token",token,{
    httpOnly:true,
    secure:process.env.NODE_ENV==="production",
    sameSite:"lax",
    maxAge:24*60*60*1000
});

res.json({
    success: true,
    message : "Login successfully"
})}
catch(error)
{
    console.log("Login error:", error.response?.data);
    alert(error.response?.data?.messgae || "Login failed");
}
};


export const updateStudentById = async (req, res, next) => {
    try {const student = await Student.findByIdAndUpdate(req.params.id, req.body,{new:true,runvalidators:true});
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
}

export const deleteStudentById = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        next(error);
    }
}
export const getProfile = async (req, res) => {
    try {
        const student = await Student.findById(req.user.id).select("-password");
        res.json(
            {
                success: true,
                student
            }
        );
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }}


       

