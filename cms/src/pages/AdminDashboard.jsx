import { useState } from "react"
import DashboardLayout from "../components/DashboardLayout"

function AdminDashboard() {

  // =======================
  // STUDENT STATE
  // =======================

  const [studentData, setStudentData] = useState({
    reg_no: "",
    full_name: "",
    department: "CSE",
    semester: "2-1"
  })

  const handleStudentChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value
    })
  }

  const handleStudentSubmit = async (e) => {
    e.preventDefault()

    const response = await fetch("http://localhost:5000/admin/add-student", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(studentData)
    })

    const data = await response.json()
    alert(`${data.message}\nEmail: ${data.generated_email}\nPassword: ${data.default_password}`)

    setStudentData({
      reg_no: "",
      full_name: "",
      department: "CSE",
      semester: "2-1"
    })
  }

  // =======================
  // FACULTY STATE
  // =======================

  const [facultyData, setFacultyData] = useState({
    faculty_id: "",
    full_name: "",
    department: "CSE"
  })

  const handleFacultyChange = (e) => {
    setFacultyData({
      ...facultyData,
      [e.target.name]: e.target.value
    })
  }

  const handleFacultySubmit = async (e) => {
    e.preventDefault()

    const response = await fetch("http://localhost:5000/admin/add-faculty", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(facultyData)
    })

    const data = await response.json()
    alert(`${data.message}\nEmail: ${data.generated_email}\nPassword: ${data.default_password}`)

    setFacultyData({
      faculty_id: "",
      full_name: "",
      department: "CSE"
    })
  }

  return (
    <DashboardLayout
      role="admin"
      sections={{
        "Add Student": (
          <div>
            <h2>Add Student</h2>

            <form onSubmit={handleStudentSubmit}>
              <input
                type="text"
                name="reg_no"
                placeholder="Registration Number"
                value={studentData.reg_no}
                onChange={handleStudentChange}
                required
              />
              <br /><br />

              <input
                type="text"
                name="full_name"
                placeholder="Full Name"
                value={studentData.full_name}
                onChange={handleStudentChange}
                required
              />
              <br /><br />

              <select
                name="department"
                value={studentData.department}
                onChange={handleStudentChange}
              >
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
              </select>
              <br /><br />

              <select
                name="semester"
                value={studentData.semester}
                onChange={handleStudentChange}
              >
                <option value="1-1">1-1</option>
                <option value="1-2">1-2</option>
                <option value="2-1">2-1</option>
                <option value="2-2">2-2</option>
                <option value="3-1">3-1</option>
                <option value="3-2">3-2</option>
              </select>
              <br /><br />

              <button type="submit">Add Student</button>
            </form>
          </div>
        ),

        "Add Faculty": (
          <div>
            <h2>Add Faculty</h2>

            <form onSubmit={handleFacultySubmit}>
              <input
                type="text"
                name="faculty_id"
                placeholder="Faculty ID"
                value={facultyData.faculty_id}
                onChange={handleFacultyChange}
                required
              />
              <br /><br />

              <input
                type="text"
                name="full_name"
                placeholder="Full Name"
                value={facultyData.full_name}
                onChange={handleFacultyChange}
                required
              />
              <br /><br />

              <select
                name="department"
                value={facultyData.department}
                onChange={handleFacultyChange}
              >
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
              </select>
              <br /><br />

              <button type="submit">Add Faculty</button>
            </form>
          </div>
        )
      }}
    />
  )
}

export default AdminDashboard