
import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Click the button to test backend");

  const API = "https://jwt-student-app2-qqxm.onrender.com/api";

  const checkBackend = async () => {
    try {
      const response = await fetch(`${API}/test`);
      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      setMessage("Backend connection failed!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>JWT Student Application</h1>
      <button onClick={checkBackend}>Check Backend</button>
      <h3>{message}</h3>
    </div>
  );
}

export default App;
