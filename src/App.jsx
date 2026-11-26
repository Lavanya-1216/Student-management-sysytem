import { useState } from 'react';
import './App.css';

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul Sharma", roll: "101", course: "B.Tech", email: "rahul@gmail.com" },
    { id: 2, name: "Priya Patel", roll: "102", course: "MBA", email: "priya@gmail.com" },
  ])
  const [form, setForm] = useState({ name: "", roll: "", course: "", email: "" })
  const [editId, setEditId] = useState(null)
  const [search, setSearch] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.roll) return alert("Fill name and roll!")
    
    if (editId) {
      setStudents(students.map(s => s.id === editId ? { ...s, ...form } : s))
      setEditId(null)
    } else {
      setStudents([...students, { ...form, id: Date.now() }])
    }
    setForm({ name: "", roll: "", course: "", email: "" })
  }

  const handleEdit = (student) => {
    setForm(student)
    setEditId(student.id)
  }

  const handleDelete = (id) => {
    if (confirm("Delete this student?")) {
      setStudents(students.filter(s => s.id !== id))
    }
  }

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.roll.includes(search)
  )

  return (
    <div className="container">
      <h1>🎓 Student Management System</h1>
      
      <input 
        className="search" 
        placeholder="Search by name or roll..." 
        value={search} 
        onChange={e => setSearch(e.target.value)} 
      />

      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Student Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Roll No" value={form.roll} onChange={e => setForm({...form, roll: e.target.value})} />
        <input placeholder="Course" value={form.course} onChange={e => setForm({...form, course: e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <button type="submit">{editId ? "Update Student" : "Add Student"}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Roll</th>
            <th>Name</th>
            <th>Course</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(s => (
            <tr key={s.id}>
              <td>{s.roll}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>{s.email}</td>
              <td>
                <button className="edit" onClick={() => handleEdit(s)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="count">Total Students: {students.length}</p>
    </div>
  )
}