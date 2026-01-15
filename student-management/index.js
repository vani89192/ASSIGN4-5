import express from "express";
import fs from "fs";
import { join } from "path";

const app = express();
const PORT = 4000;
const dbPath = join(process.cwd(), "db.json");

app.use(express.json()); 

const readStudents = () => {
  const data = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(data).students;
};

const writeStudents = (students) => {
  fs.writeFileSync(dbPath, JSON.stringify({ students }, null, 2));
};

app.get("/students", (req, res) => {
  const students = readStudents();
  res.json({ success: true, data: students });
});

app.post("/students", (req, res) => {
  const { name, course, year } = req.body;
  if (!name || !course || !year) {
    return res.status(400).json({ success: false, message: "All fields are required (name, course, year)" });
  }

  const students = readStudents();
  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    course,
    year
  };

  students.push(newStudent);
  writeStudents(students);

  res.status(201).json({ success: true, message: "Student added successfully", data: newStudent });
});

app.put("/students", (req, res) => {
  const { id, name, course, year } = req.body;
  if (!id) {
    return res.status(400).json({ success: false, message: "Student ID is required" });
  }

  const students = readStudents();
  const studentIndex = students.findIndex((s) => s.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({ success: false, message: "Student not found" });
  }

  if (name) students[studentIndex].name = name;
  if (course) students[studentIndex].course = course;
  if (year) students[studentIndex].year = year;

  writeStudents(students);
  res.json({ success: true, message: "Student updated successfully", data: students[studentIndex] });
});

app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const students = readStudents();
  const studentIndex = students.findIndex((s) => s.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({ success: false, message: "Student not found" });
  }

  const removedStudent = students.splice(studentIndex, 1)[0];
  writeStudents(students);

  res.json({ success: true, message: "Student deleted successfully", data: removedStudent });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
