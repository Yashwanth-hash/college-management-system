function Sidebar({ buttons, setActive }) {
  return (
    <div
      style={{
        width: "220px",
        backgroundColor: "#1e293b",
        color: "white",
        padding: "20px",
        minHeight: "calc(100vh - 60px)"
      }}
    >
      {buttons.map((btn, index) => (
        <div
          key={index}
          onClick={() => setActive(btn)}
          style={{
            marginBottom: "15px",
            cursor: "pointer",
            padding: "10px",
            borderRadius: "5px"
          }}
        >
          {btn}
        </div>
      ))}
    </div>
  )
}

export default Sidebar

