require("dotenv").config()
const express = require("express")
const mysql = require("mysql2")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err)
    return
  }
  console.log("Connected to MySQL")
})

/* =========================
   TEST ROUTE
========================= */

app.get("/", (req, res) => {
  res.send("Backend is running 🚀")
})

/* =========================
   LOGIN
========================= */

app.post("/login", (req, res) => {
  const { email, password } = req.body

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?"

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database error" })
    }

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    res.json({
      message: "Login successful",
      user: results[0]
    })
  })
})

/* =========================
   STUDENT DATA
========================= */

app.get("/student/:reg_no", (req, res) => {
  const reg_no = req.params.reg_no

  const studentQuery = `
    SELECT * FROM students WHERE reg_no = ?
  `

  const marksQuery = `
    SELECT sub.subject_name, m.exam_type, m.score
    FROM marks m
    JOIN subjects sub ON m.subject_code = sub.subject_code
    WHERE m.reg_no = ?
  `

  const attendanceQuery = `
    SELECT sub.subject_name, a.date, a.status
    FROM attendance a
    JOIN subjects sub ON a.subject_code = sub.subject_code
    WHERE a.reg_no = ?
  `

  db.query(studentQuery, [reg_no], (err, studentResult) => {
    if (err) return res.status(500).json(err)

    db.query(marksQuery, [reg_no], (err, marksResult) => {
      if (err) return res.status(500).json(err)

      db.query(attendanceQuery, [reg_no], (err, attendanceResult) => {
        if (err) return res.status(500).json(err)

        res.json({
          student: studentResult[0],
          marks: marksResult,
          attendance: attendanceResult
        })
      })
    })
  })
})

/* =========================
   FACULTY SUBJECT FETCH
========================= */

app.get("/faculty/:faculty_id/subject", (req, res) => {
  const faculty_id = req.params.faculty_id

  const sql = `
    SELECT subject_code, subject_name 
    FROM subjects 
    WHERE faculty_id = ?
  `

  db.query(sql, [faculty_id], (err, result) => {
    if (err) return res.status(500).json(err)

    if (result.length === 0) {
      return res.status(404).json({ message: "No subject assigned" })
    }

    res.json(result[0])
  })
})

/* =========================
   FACULTY ADD / UPDATE MARKS
========================= */

app.post("/faculty/add-marks", (req, res) => {
  const { reg_no, subject_code, exam_type, score } = req.body

  const checkQuery = `
    SELECT * FROM marks 
    WHERE reg_no = ? AND subject_code = ? AND exam_type = ?
  `

  db.query(checkQuery, [reg_no, subject_code, exam_type], (err, results) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ message: "Database error" })
    }

    if (results.length > 0) {
      // UPDATE existing mark
      const updateQuery = `
        UPDATE marks 
        SET score = ?
        WHERE reg_no = ? AND subject_code = ? AND exam_type = ?
      `

      db.query(updateQuery, [score, reg_no, subject_code, exam_type], (err) => {
        if (err) {
          console.error(err)
          return res.status(500).json({ message: "Update failed" })
        }

        res.json({ message: "Marks updated successfully" })
      })
    } else {
      // INSERT new mark
      const insertQuery = `
        INSERT INTO marks (reg_no, subject_code, exam_type, score)
        VALUES (?, ?, ?, ?)
      `

      db.query(insertQuery, [reg_no, subject_code, exam_type, score], (err) => {
        if (err) {
          console.error(err)
          return res.status(500).json({ message: "Insert failed" })
        }

        res.json({ message: "Marks added successfully" })
      })
    }
  })
})

app.post("/faculty/mark-attendance", (req, res) => {
  const { reg_no, subject_code, date, status } = req.body

  const checkQuery = `
    SELECT * FROM attendance
    WHERE reg_no = ? AND subject_code = ? AND date = ?
  `

  db.query(checkQuery, [reg_no, subject_code, date], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" })

    if (results.length > 0) {
      const updateQuery = `
        UPDATE attendance
        SET status = ?
        WHERE reg_no = ? AND subject_code = ? AND date = ?
      `

      db.query(updateQuery, [status, reg_no, subject_code, date], (err) => {
        if (err) return res.status(500).json({ message: "Update failed" })
        res.json({ message: "Attendance updated" })
      })
    } else {
      const insertQuery = `
        INSERT INTO attendance (reg_no, subject_code, date, status)
        VALUES (?, ?, ?, ?)
      `

      db.query(insertQuery, [reg_no, subject_code, date, status], (err) => {
        if (err) return res.status(500).json({ message: "Insert failed" })
        res.json({ message: "Attendance marked" })
      })
    }
  })
})
app.post("/admin/add-student", (req, res) => {
  const { reg_no, full_name, department, semester } = req.body

  const email = `${reg_no.toLowerCase()}@vitapstudent.ac.in`
  const password = "pass123"
  const role = "student"

  const studentQuery = `
    INSERT INTO students (reg_no, full_name, department, semester)
    VALUES (?, ?, ?, ?)
  `

  db.query(studentQuery, [reg_no, full_name, department, semester], (err) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ message: "Failed to add student" })
    }

    const userQuery = `
      INSERT INTO users (email, password, role, reference_id)
      VALUES (?, ?, ?, ?)
    `

    db.query(userQuery, [email, password, role, reg_no], (err) => {
      if (err) {
        console.error(err)
        return res.status(500).json({ message: "User creation failed" })
      }

      res.json({ 
        message: "Student added successfully",
        generated_email: email,
        default_password: password
      })
    })
  })
})
app.post("/admin/add-faculty", (req, res) => {
  const { faculty_id, full_name, department } = req.body

  const email = `${faculty_id.toLowerCase()}@vitapfaculty.ac.in`
  const password = "pass123"
  const role = "faculty"

  const facultyQuery = `
    INSERT INTO faculty (faculty_id, full_name, department)
    VALUES (?, ?, ?)
  `

  db.query(facultyQuery, [faculty_id, full_name, department], (err) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ message: "Failed to add faculty" })
    }

    const userQuery = `
      INSERT INTO users (email, password, role, reference_id)
      VALUES (?, ?, ?, ?)
    `

    db.query(userQuery, [email, password, role, faculty_id], (err) => {
      if (err) {
        console.error(err)
        return res.status(500).json({ message: "User creation failed" })
      }

      res.json({
        message: "Faculty added successfully",
        generated_email: email,
        default_password: password
      })
    })
  })
})
app.get("/student/:reg_no/timetable", (req, res) => {
  const reg_no = req.params.reg_no

  const query = `
    SELECT t.\`day\`, t.\`period\`, s.subject_name
    FROM students st
    JOIN timetable1 t
      ON st.semester = t.semester
      AND st.department = t.department
    JOIN subjects s
      ON t.subject_code = s.subject_code
    WHERE st.reg_no = ?
    ORDER BY FIELD(t.\`day\`, 'Monday','Tuesday','Wednesday','Thursday','Friday'),
             t.\`period\`;
  `

  db.query(query, [reg_no], (err, results) => {
    if (err) {
      console.error("Timetable Error:", err)
      return res.status(500).json(err)
    }

    res.json(results)
  })
})
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})


