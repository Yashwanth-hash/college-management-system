import { useState } from "react"
import Sidebar from "./Sidebar"
import Navbar from "./Navbar"

function DashboardLayout({ role, sections }) {
  const studentButtons = ["Timetable", "Attendance", "Marks"]
  const facultyButtons = ["Timetable", "Enter Marks", "Attendance"]
  const adminButtons = ["Add Student", "Add Faculty", "Add Subject", "Create Timetable"]

  const buttons =
    role === "student"
      ? studentButtons
      : role === "faculty"
      ? facultyButtons
      : adminButtons

  const [active, setActive] = useState(buttons[0])

  return (
    <div>
      <Navbar role={role} />

      <div style={{ display: "flex" }}>
        <Sidebar buttons={buttons} setActive={setActive} />

        <div style={{ padding: "30px", flex: 1 }}>
          {sections && sections[active]}
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout
