 import { useEffect, useState } from "react"
import DashboardLayout from "../components/DashboardLayout"

function StudentDashboard() {
  const [data, setData] = useState(null)
  const [timetable, setTimetable] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const reg_no = localStorage.getItem("reference_id")

    Promise.all([
      fetch(`http://localhost:5000/student/${reg_no}`).then(res => res.json()),
      fetch(`http://localhost:5000/student/${reg_no}/timetable`).then(res => res.json())
    ])
      .then(([studentData, timetableData]) => {
        setData(studentData)
        setTimetable(Array.isArray(timetableData) ? timetableData : [])
        setLoading(false)
      })
      .catch((err) => {
        console.error("Error fetching data:", err)
        setLoading(false)
      })
  }, [])

  if (loading) return <div>Loading...</div>
  if (!data) return <div>Failed to load data</div>

  return (
    <DashboardLayout
      role="student"
      sections={{
        Timetable: (
  <div>
    <h2>Timetable</h2>

    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>Day</th>
          <th>1</th>
          <th>2</th>
          <th>3</th>
          <th>4</th>
          <th>5</th>
          <th>6</th>
        </tr>
      </thead>

      <tbody>
        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => {
          const dayData = timetable.filter(item => item.day === day)

          return (
            <tr key={day}>
              <td><strong>{day}</strong></td>

              {[1,2,3,4,5,6].map(period => {
                const slot = dayData.find(d => d.period === period)
                return (
                  <td key={period}>
                    {slot ? slot.subject_name : "-"}
                  </td>
                )
              })}
            </tr>
          )
        })}
      </tbody>
    </table>
  </div>
),
        Attendance: (
          <div>
  <h2>Timetable</h2>

  <table
    style={{
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "16px",
      marginTop: "15px",
      textAlign: "center"
    }}
    border="1"
  >
    <thead style={{ backgroundColor: "#f4f6f9" }}>
      <tr>
        <th style={{ padding: "14px" }}>Day</th>
        <th style={{ padding: "14px" }}>1</th>
        <th style={{ padding: "14px" }}>2</th>
        <th style={{ padding: "14px" }}>3</th>
        <th style={{ padding: "14px" }}>4</th>
        <th style={{ padding: "14px" }}>5</th>
        <th style={{ padding: "14px" }}>6</th>
      </tr>
    </thead>

    <tbody>
      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => {
        const dayData = timetable.filter(item => item.day === day)

        return (
          <tr key={day}>
            <td style={{ padding: "14px", fontWeight: "bold" }}>
              {day}
            </td>

            {[1, 2, 3, 4, 5, 6].map((period) => {
              const slot = dayData.find(d => d.period === period)

              return (
                <td
                  key={period}
                  style={{
                    padding: "14px",
                    backgroundColor: slot ? "#ffffff" : "#fafafa"
                  }}
                >
                  {slot ? slot.subject_name : "-"}
                </td>
              )
            })}
          </tr>
        )
      })}
    </tbody>
  </table>
</div>
        ),

        Marks: (
          <div>
  <h2>Marks</h2>

  <table
    style={{
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "16px",
      marginTop: "15px"
    }}
    border="1"
  >
    <thead style={{ backgroundColor: "#f2f2f2" }}>
      <tr>
        <th style={{ padding: "12px" }}>Subject</th>
        <th style={{ padding: "12px" }}>Exam</th>
        <th style={{ padding: "12px" }}>Score</th>
      </tr>
    </thead>

    <tbody>
      {(data.marks || []).map((m, index) => (
        <tr key={index} style={{ textAlign: "center" }}>
          <td style={{ padding: "12px" }}>{m.subject_name}</td>
          <td style={{ padding: "12px" }}>{m.exam_type}</td>
          <td style={{ padding: "12px" }}>{m.score}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
        )
      }}
    />
  )
}

export default StudentDashboard