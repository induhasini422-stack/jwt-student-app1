import { useState } from "react";
import "./App.css";

// Replace this with your actual backend URL
const API_URL = "https://your-backend-url.onrender.com";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setMessage("Login successful!");
      } else {
        setMessage(data.message || "Invalid credentials");
      }
    } catch (err) {
      setMessage("Error connecting to backend");
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    setStudents([]);
    setMessage("");
  };

  // Fetch students (protected route)
  const getStudents = async () => {
    try {
      const res = await fetch(`${API_URL}/students`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setStudents(Array.isArray(data) ? data : data.students || []);
      } else {
        setMessage(data.message || "Failed to fetch students");
      }
    } catch (err) {
      setMessage("Error fetching students");
    }
  };

  // Add new student (protected route)
  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!name.trim() || !course.trim()) return;
    try {
      const res = await fetch(`${API_URL}/students`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, course }),
      });
      if (res.ok) {
        setName("");
        setCourse("");
        getStudents();
      } else {
        const data = await res.json();
        setMessage(data.message || "Failed to add student");
      }
    } catch (err) {
      setMessage("Error adding student");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Secure Student Management</h1>

        {!token ? (
          <form className="form-section" onSubmit={handleLogin}>
            <h2>Login</h2>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary full-width">
              Login
            </button>
            {message && <p className="status-error">{message}</p>}
          </form>
        ) : (
          <>
            <p className="status-success">Login successful!</p>
            <h2 className="subtitle">Student Dashboard</h2>
            <p className="auth-note">JWT Authentication Successful!</p>

            <div className="button-row">
              <button onClick={handleLogout} className="btn-primary">
                Logout
              </button>
              <button onClick={getStudents} className="btn-primary">
                Get Students
              </button>
            </div>

            <div className="form-section">
              <h3 className="section-heading">Add New Student</h3>
              <form onSubmit={handleAddStudent}>
                <input
                  type="text"
                  placeholder="Student Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Course"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary full-width">
                  Add Student
                </button>
              </form>
            </div>

            <div className="list-section">
              <h3 className="section-heading">Student List</h3>
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Course</th>
                  </tr>
                </thead>
                <tbody>
                  {students.length > 0 ? (
                    students.map((s, idx) => (
                      <tr key={s.id || s._id || idx}>
                        <td>{s.id || idx + 1}</td>
                        <td>{s.name}</td>
                        <td>{s.course}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="empty-row">
                        Click "Get Students" to load records.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}