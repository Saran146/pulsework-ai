
import request from "supertest";
import app from "../app.js";
import {
  connectTestDB,
  clearTestDB,
  closeTestDB
} from "./setup.js";

// Connect to test database
beforeAll(async () => {
  await connectTestDB();
}, 30000);

// Clear database before each test
beforeEach(async () => {
  await clearTestDB();
}, 30000);

// Close database after tests
afterAll(async () => {
  await closeTestDB();
}, 30000);

describe("Student API Testing", () => {

  // Test case 1
  test("GET students", async () => {
    const response = await request(app)
      .get("/api/students");

    expect(response.statusCode).toBe(200);
  });

  // Test case 2
  test("POST student", async () => {
    const newStudent = {
      name: "pratho",
      email: "pratho@gmail.com",
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123"
    };

    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
  });

  // Test case 3
  test("PUT student", async () => {
    const newStudent = {
      name: "pratho",
      email: "pratho@gmail.com",
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123"
    };

    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    const studentId = response.body.student._id;

    const updatedStudent = {
      name: "sri",
      email: "sri@gmail.com",
      department: "CSBS",
      age: 32,
      password: "password",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123"
    };

    const respons = await request(app)
      .put(`/api/students/${studentId}`)
      .send(updatedStudent);

    expect(respons.statusCode).toBe(200);
  });

});
