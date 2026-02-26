import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState("student")
  
  const handleLogin = async () => {
  const emailInput = document.querySelector("input[type='email']").value
  const passwordInput = document.querySelector("input[type='password']").value

  try {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: emailInput,
        password: passwordInput
      })
    })

    const data = await response.json()

    if (!response.ok) {
      alert(data.message)
      return
    }

    localStorage.setItem("role", data.user.role)
    localStorage.setItem("reference_id", data.user.reference_id)

    if (data.user.role === "student") navigate("/student")
    if (data.user.role === "faculty") navigate("/faculty")
    if (data.user.role === "admin") navigate("/admin")

  } catch (error) {
    console.error("Login failed:", error)
  }
}



  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f6f9"
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          width: "300px",
          textAlign: "center"
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          College Management System
        </h2>

        <input
          type="email"
          placeholder="Email"
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Password"
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <select
          onChange={(e) => setRole(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
        >
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#1e3a8a",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Login
        </button>
      </div>
    </div>
  )
}


export default Login
