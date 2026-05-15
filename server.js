const express = require("express");
const cors = require("cors");

const db = require("./firebase");
const response = require("./utils/response");

const app = express();

app.use(cors());
app.use(express.json());


// Add Student
app.post("/students", async (req, res) => {

  try {

    const { name, email, age } = req.body;

    if (!name || !email || !age) {

      return response.validationError(res, "All fields are required", [
        {
          field: "name/email/age",
          message: "Required fields missing",
        },
      ]);

    }

    const existingStudent = await db
      .collection("students")
      .where("email", "==", email)
      .get();

    if (!existingStudent.empty) {

      return response.badRequest(res, "Email already exists");

    }

    const student = {
      name,
      email,
      age,
      createdAt: new Date(),
    };

    const docRef = await db
      .collection("students")
      .add(student);

    return response.created(res, {
      id: docRef.id,
      ...student,
    }, "Student created successfully");

  } catch (error) {

    return response.serverError(res, error.message || "Internal server error");

  }

});


// Get All Students
app.get("/students", async (req, res) => {

  try {

    const snapshot = await db
      .collection("students")
      .get();

    const students = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return response.success(res, students, "Students fetched successfully");

  } catch (error) {

    return response.serverError(res, error.message || "Internal server error");

  }

});


// Get Student By ID
app.get("/students/:id", async (req, res) => {

  try {

    const studentDoc = await db
      .collection("students")
      .doc(req.params.id)
      .get();

    if (!studentDoc.exists) {

      return response.notFound(res, "Student not found");

    }

    return response.success(res, {
      id: studentDoc.id,
      ...studentDoc.data(),
    }, "Student fetched successfully");

  } catch (error) {

    return response.serverError(res, error.message || "Internal server error");

  }

});


// Unauthorized Example
app.get("/unauthorized", (req, res) => {

  return response.unauthorized(res, "Unauthorized access");

});


// Forbidden Example
app.get("/forbidden", (req, res) => {

  return response.forbidden(res, "Access denied");

});


// Unknown Route
app.use((req, res) => {

  return response.notFound(res, "Route not found");

});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
