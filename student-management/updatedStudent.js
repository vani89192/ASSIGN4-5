import fetch from "node-fetch"; 
const url = "http://localhost:3000/students";

async function updateStudent() {
  try {
    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: 1,              
        name: "Rohan",     
        year: 3             
      })
    });

    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

updateStudent();
