import { useEffect, useState } from "react"
import DashboardLayout from "../components/DashboardLayout"

function FacultyDashboard() {
  const [subject, setSubject] = useState(null)

  // Marks state
  const [marksData, setMarksData] = useState({
    reg_no: "",
    exam_type: "CAT",
    score: ""
  })

  // Attendance state
  const [attendanceData, setAttendanceData] = useState({
    reg_no: "",
    date: "",
    status: "Present"
  })

  useEffect(() => {
    const faculty_id = localStorage.getItem("reference_id")

    fetch(`http://localhost:5000/faculty/${faculty_id}/subject`)
      .then(res => res.json())
      .then(data => setSubject(data))
  }, [])

  // =======================
  // MARKS FUNCTIONS
  // =======================

  const handleMarksChange = (e) => {
    setMarksData({
      ...marksData,
      [e.target.name]: e.target.value
    })
  }

  const handleMarksSubmit = async (e) => {
    e.preventDefault()

    const response = await fetch("http://localhost:5000/faculty/add-marks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        reg_no: marksData.reg_no,
        subject_code: subject.subject_code,
        exam_type: marksData.exam_type,
        score: marksData.score
      })
    })

    const data = await response.json()
    alert(data.message)

    setMarksData({
      reg_no: "",
      exam_type: "CAT",
      score: ""
    })
  }

  // =======================
  // ATTENDANCE FUNCTIONS
  // =======================

  const handleAttendanceChange = (e) => {
    setAttendanceData({
      ...attendanceData,
      [e.target.name]: e.target.value
    })
  }

  const handleAttendanceSubmit = async (e) => {
    e.preventDefault()

    const response = await fetch("http://localhost:5000/faculty/mark-attendance", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        reg_no: attendanceData.reg_no,
        subject_code: subject.subject_code,
        date: attendanceData.date,
        status: attendanceData.status
      })
    })

    const data = await response.json()
    alert(data.message)

    setAttendanceData({
      reg_no: "",
      date: "",
      status: "Present"
    })
  }

  return (
    <DashboardLayout
      role="faculty"
      sections={{
        "Timetable": <h2>Faculty Timetable Coming Soon</h2>,

        "Enter Marks": (
          <div>
            <h2>Enter Marks</h2>

            {subject ? (
              <>
                <p>
                  Subject: <strong>{subject.subject_code}</strong> - {subject.subject_name}
                </p>

                <form onSubmit={handleMarksSubmit}>
                  <input
                    type="text"
                    name="reg_no"
                    placeholder="Student Reg No"
                    value={marksData.reg_no}
                    onChange={handleMarksChange}
                    required
                  />
                  <br /><br />

                  <select
                    name="exam_type"
                    value={marksData.exam_type}
                    onChange={handleMarksChange}
                  >
                    <option value="CAT">CAT</option>
                    <option value="FAT">FAT</option>
                    <option value="LAB">LAB</option>
                  </select>
                  <br /><br />

                  <input
                    type="number"
                    name="score"
                    placeholder="Score"
                    value={marksData.score}
                    onChange={handleMarksChange}
                    required
                  />
                  <br /><br />

                  <button type="submit">Submit</button>
                </form>
              </>
            ) : (
              <p>Loading subject...</p>
            )}
          </div>
        ),

        "Attendance": (
          <div>
            <h2>Mark Attendance</h2>

            {subject ? (
              <>
                <p>
                  Subject: <strong>{subject.subject_code}</strong> - {subject.subject_name}
                </p>

                <form onSubmit={handleAttendanceSubmit}>
                  <input
                    type="text"
                    name="reg_no"
                    placeholder="Student Reg No"
                    value={attendanceData.reg_no}
                    onChange={handleAttendanceChange}
                    required
                  />
                  <br /><br />

                  <input
                    type="date"
                    name="date"
                    value={attendanceData.date}
                    onChange={handleAttendanceChange}
                    required
                  />
                  <br /><br />

                  <select
                    name="status"
                    value={attendanceData.status}
                    onChange={handleAttendanceChange}
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                  </select>
                  <br /><br />

                  <button type="submit">Submit</button>
                </form>
              </>
            ) : (
              <p>Loading subject...</p>
            )}
          </div>
        )
      }}
    />
  )
}

export default FacultyDashboard