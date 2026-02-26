import { useNavigate } from "react-router-dom"

function Navbar({ role }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("role")
    navigate("/")
  }

  return (
    <div
      style={{
        height: "60px",
        backgroundColor: "#0f172a",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px"
      }}
    >
      <h3>{role.toUpperCase()} PORTAL</h3>
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#ef4444",
          border: "none",
          color: "white",
          padding: "8px 15px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  )
}

export default Navbar
