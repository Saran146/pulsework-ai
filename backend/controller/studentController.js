
import Student from "../model/Student.js";
import bcrypt from "bcrypt";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

// Get all students
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        logger.info("All students fetched");

        return res.status(200).json(students);

    } catch (err) {
        logger.error("Error fetching students", {
            error: err.message
        });

        return res.status(500).json({
            message: err.message
        });
    }
};

// Add student
export const addStudent = async (req, res) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        // Upload image only if file exists
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            imageUrl,
            imagePublicId
        });

        logger.info("Student added", {
            studentId: student._id
        });

        return res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (err) {
        logger.error("Error adding student", {
            error: err.message,
            email: req.body.email
        });

        return res.status(500).json({
            message: err.message
        });
    }
};

// Get single student
export const getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "student not found"
            });
        }

        return res.status(200).json(student);

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

// Update student
export const updateStudent = async (req, res) => {
    try {
        const updateData = { ...req.body };

        // Hash password if a new password is provided
        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "student not found"
            });
        }

        logger.info("Student updated", {
            studentId: student._id
        });

        return res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (err) {
        return res.status(400).json({
            message: err.message
        });
    }
};

// Delete student
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "student not found"
            });
        }

        logger.info("Student deleted", {
            studentId: student._id
        });

        return res.status(200).json({
            message: "student deleted successfully"
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

// Register student
export const registerStudent = async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            role: "student"
        });

        logger.info("Student registered", {
            studentId: student._id
        });

        return res.status(201).json({
            message: "Student registered successfully",
            student
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Login student
export const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const student = await Student.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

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
                message: "Invalid password"
            });
        }

        logger.info("Student logged in", {
            studentId: student._id,
            email: student.email
        });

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
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error during login"
        });
    }
};

// Get student profile
export const getProfile = async (req, res) => {
    try {
        const student = await Student.findById(
            req.user.id
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
