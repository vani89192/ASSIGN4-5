import fetch from "node-fetch"; // 

const studentId = 1; 
const url = `http://localhost:3000/students/${studentId}`;

async function deleteStudent() {
  try {
    const res = await fetch(url, { method: "DELETE" });
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

deleteStudent();
