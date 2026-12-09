import express from "express";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import {registerStudent,loginStudent,getProfile} from "../controller/studentController.js";
import{
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent
} from "../controller/studentController.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router=express.Router();
router.get("/",getStudents);
// router.get("/profile",authMiddleware,getProfile);
// router.post("/",authMiddleware,roleMiddleware("admin"),addStudent);
// router.get("/",authMiddleware,roleMiddleware("admin","student"),getStudents);
// router.put("/:id",authMiddleware,roleMiddleware("admin"),updateStudent);
// router.delete("/:id",authMiddleware,roleMiddleware("admin"),deleteStudent);
//router.post("/",upload.single("file"),validateSchema,addStudent);
router.post("/",addStudent);
router.get("/:id",getStudent);
router.put("/:id",updateStudent);
router.delete("/:id",deleteStudent);
router.post("/register",registerStudent);
router.post("/login",loginStudent);

router.post("/upload",upload.single("file"),(req,res)=>{
    if(!req.file){
        return res.status(400).json({message:"No file uploaded"});
    }else{
        return res.status(200).json({message:"File uploaded successfully",file:req.file});
    }
});

export default router;