import fetch from "node-fetch"; 

const url = "http://localhost:3000/students";

async function addStudent() {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Rahul",
        course: "Computer Science",
        year: 2
      })
    });
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

addStudent();
