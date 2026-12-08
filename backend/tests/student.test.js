import request from  "supertest";
import app from "../app.js";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();
const agent = request.agent(app);
let studentIdl;
const testStudent={
    name:"Test Student",
    email: "test@gmail.com",
    department:"Computer Science",
    age:22,
    pasword:"123456",
    iageUrl:"imageUrl",
    imagePublicId:"imagePublicId"
};
// runs before the test 

beforeAll(async () =>{
    await connectDB();
    const login =(await agent.post("/api/students/login"))
    .set("Content-Type","application/json; charset=utf-8")
    .send(
       { email : process.env.TEST_EMAIL,
        password : process.env.TEST_PASSWORD
       }
    )
    console.log("Login status: ", login.status);
    console.log("Login response:", login.body);

    expect(login.status).toBe(200);
},100000);
describe("Student CRUD Testing", ()=>
{
    test("POST -Add student",async()=>
    {
        const response = await agent
            .post("/api/students")
            .send(testStudent);
        expect(response.status).toBe(201);
        expect(response.body.message).toBe("No file uploaded");

    })
})
// run after the test 
// afterAll(async ()=>{ 
//     await mongoose.disconnect();
// });
// describe("Student API testing",()=>{
//     test("GET /api/student should return success",async()=>
//     {
//         const response = await request(app).get("/api/student")
//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API Route");
//     })
// })
// // test -2 : api route for student
// test("GET /api/students should return 401",async()=>{
//     const response = await request(app)
//     .get("/api/students");
// expect(response.status).toBe(401


// );
// })