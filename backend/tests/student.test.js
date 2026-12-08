
import request from "supertest";
import app from "../app.js";
import Student from "../model/Student.js";
import bcrypt from "bcrypt";
import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

const agent = request.agent(app);

let testStudent;

const testStudentData = {
    name: "Test Student",
    email: "test@gmail.com",
    department: "Computer Science",
    age: 22,
    password: "123456"
};

// Connect to test database
beforeAll(async () => {
    await connectTestDB();
}, 100000);

// Clear database and create student before every test
beforeEach(async () => {
    await clearTestDB();

    const hashedPassword = await bcrypt.hash(
        testStudentData.password,
        10
    );

    testStudent = await Student.create({
        name: testStudentData.name,
        email: testStudentData.email,
        department: testStudentData.department,
        age: testStudentData.age,
        password: hashedPassword,
        role: "student"
    });
});

// Disconnect database after all tests
afterAll(async () => {
    await closeTestDB();
});

// Student API Testing
describe("Student API Testing", () => {

    test("GET /api/students should return 200", async () => {

        const response = await request(app)
            .get("/api/students");

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBe(1);
    });

});

// Student Login Testing
describe("Student Login Testing", () => {

    test("POST /api/students/login should return 200", async () => {

        const response = await agent
            .post("/api/students/login")
            .send({
                email: testStudentData.email,
                password: testStudentData.password
            });

        console.log("Login status:", response.status);
        console.log("Login response:", response.body);

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Login successfully");
        expect(response.headers["set-cookie"]).toBeDefined();
    });

});

// Student CRUD Testing
describe("Student CRUD Testing", () => {

    test("POST /api/students should create a student", async () => {

        const newStudent = {
            name: "Somu",
            email: "somu@gmail.com",
            department: "CSE",
            age: 22,
            password: "password123"
        };

        const response = await request(app)
            .post("/api/students")
            .send(newStudent);

        expect(response.status).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Student created successfully");
        expect(response.body.student.email).toBe("somu@gmail.com");
        expect(response.body.student.password).toBeUndefined();

    });

});
