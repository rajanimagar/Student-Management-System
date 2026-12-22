
import React, { useState, useEffect } from 'react';

function App() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");

    const [students, setStudents] = useState([]);

    // GET - Display All Students
    async function fetchStudents() {
        try {
            const response = await fetch('http://localhost:3000/students');

            const data = await response.json();

            setStudents(data);
        }
        catch (error) {
            console.log("Error:", error);
        }
    }

    // Run when page loads
    useEffect(() => {
        fetchStudents();
    }, []);

    // POST - Add Student
    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:3000/students', {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    name: name,
                    email: email,
                    course: course
                })
            });

            const data = await response.text();

            if (!response.ok) {
                throw new Error(data);
            }

            alert(data);

            setName('');
            setEmail('');
            setCourse('');

            fetchStudents();
        }
        catch (error) {
            alert("Error: " + error.message);
        }
    }

    return (
        <div>

            <h1>Student Management System</h1>

            <h2>Student Registration</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Enter Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">
                    Add Student
                </button>

            </form>

            <hr />

            <h2>All Students</h2>

            {students.map((student) => (

                <div key={student._id}>

                    <p>Name: {student.name}</p>

                    <p>Email: {student.email}</p>

                    <p>Course: {student.course}</p>

                    <hr />

                </div>

            ))}

        </div>
    );
}

export default App;
