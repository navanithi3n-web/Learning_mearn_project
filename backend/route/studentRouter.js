import express from "express";
import { getAllStudents, createStudent, getStudentById, updateStudentById,registerStudent ,deleteStudentById,
    loginStudent
 } from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getProfile } from "../controller/studentController.js";
import roleMiddleware from "../middleware/roleMiddleware.js"


const router = express.Router();

// router.get("/",getAllStudents)
// router.post("/",upload.single("file"),roleMiddleware,validateSchema,createStudent)
router.post("/login",loginStudent);
router.post("/register",registerStudent)
router.get("/profile",authMiddleware,getProfile)
router.post("/",authMiddleware,roleMiddleware("admin"),createStudent);
router.get("/",authMiddleware,roleMiddleware("admin","student"),getAllStudents,);
router.put("/:id",authMiddleware,roleMiddleware("admin"),updateStudentById);
router.delete("/:id",authMiddleware,roleMiddleware("admin","student"),deleteStudentById);

// router.get("/:id",getStudentById)
// router.put("/:id",validateSchema,updateStudentById)
// router.delete("/:id",deleteStudentById)

router.post("/upload",upload.single("file"),(req,res)=>{
    if(!req.file){
        return res.status(400).json({message:"No file uploaded"})
    }
    res.status(200).json({message:"File uploaded successfully",file:req.file})
})


export default router;