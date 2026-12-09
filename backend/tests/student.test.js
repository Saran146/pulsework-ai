import request from "supertest";
import app from "../app.js";
 import connectDB from "../config/db.js";
import mongoose from "mongoose";
// import dotenv from "dotenv";
// dotenv.config();

import{
    connectTestDB,
    clearTestDB,
    closeTestDB
}from "./setup.js";

beforeAll(async()=>{
    await connectTestDB();
});

beforeEach(async()=>{
    await clearTestDB();
});

afterAll(async()=>{
    await closeTestDB();
});

describe("Student API Testing",()=>{
    test("GET students",async()=>{
        const response=await request(app).get("/api/students");
        expect(response.statusCode).toBe(200);
    });
});

test("POST student",async()=>{
    const newStudent={
        name:"saran",
        email:"saran@gmail.com",
        department:"CSE",
        age:22,
        password:"password123",
        imageUrl:"imageUrl",
        imagePublishId:"image123"
        };
        const response =await request(app)
        .post("/api/students")
        .send(newStudent);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully")
})

test("PUT student",async()=>{
    const newStudent={
        name:"saran",
        email:"saran@gmail.com",
        department:"CSE",
        age:22,
        password:"password123",
        imageUrl:"imageUrl",
        imagePublishId:"image123"
        };
        const response =await request(app)
        .post("/api/students")
        .send(newStudent);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully")
})