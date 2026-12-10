import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/students`;

const API = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// Get all students
export const getStudents = async () => {
    const response = await API.get("/");
    return response.data;
};

// Add student
export const addStudent = async (student) => {
    const response = await API.post("/", student,{withCredentials: true});
    return response.data;
};

// Update student
export const updateStudent = async (id, student) => {
    const response = await API.put(`/${id}`, student,{withCredentials: true});
    return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
    const response = await API.delete(`/${id}`);
    return response.data;
};

// Register student
export const registerStudent = async (student) => {
    const response = await API.post("/register", student,{withCredentials: true});
    return response.data;
};

// Login student
export const loginStudent = async (student) => {
    const response = await API.post("/login", student,{withCredentials: true});
    return response.data;
};

// Get student profile
export const getProfile = async () => {
    const response = await API.get("/profile");
    return response.data;
};