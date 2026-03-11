import React, { useEffect, useState } from 'react';
import { fetchStudents, addStudent, searchByCourse } from './services/api';

function StudentCard({ s, onEdit, onDelete }) {
  return (
    <div className="card">
      <div className="card-main">
        <div className="card-title">{s.name}</div>
        <div className="card-sub">{s.email} • {s.enrollmentNumber || '—'}</div>
        <div className="card-courses">{s.courses && s.courses.length ? s.courses.join(', ') : 'No courses'}</div>
      </div>
      <div className="card-actions">
        <button className="btn small" onClick={() => onEdit(s)}>Edit</button>
        <button className="btn small danger" onClick={() => onDelete(s._id)}>Delete</button>
      </div>
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', enrollmentNumber: '', courses: '' });
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [editing, setEditing] = useState(null);

  async function load() {
    try {
      setLoading(true);
      const data = await fetchStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleAdd(e) {
    e.preventDefault();
    try {
      const payload = { ...form, courses: form.courses.split(',').map(s => s.trim()).filter(Boolean) };
      await addStudent(payload);
      setForm({ name: '', email: '', enrollmentNumber: '', courses: '' });
      setMessage({ type: 'success', text: 'Student added' });
      load();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  async function handleSearch(e) {
    e && e.preventDefault();
    try {
      if (!query) return load();
      setLoading(true);
      const res = await searchByCourse(query);
      setStudents(Array.isArray(res) ? res : []);
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }

  function startEdit(student) {
    setEditing(student);
    setForm({ name: student.name, email: student.email, enrollmentNumber: student.enrollmentNumber || '', courses: (student.courses||[]).join(', ') });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id) {
    if (!confirm('Delete this student?')) return;
    try {
      await fetch(`/api/students/${id}`, { method: 'DELETE' });
      setMessage({ type: 'success', text: 'Student deleted' });
      load();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  async function handleUpdate(e) {
    e.preventDefault();
    if (!editing) return;
    try {
      const payload = { ...form, courses: form.courses.split(',').map(s => s.trim()).filter(Boolean) };
      await fetch(`/api/students/${editing._id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      setEditing(null);
      setForm({ name: '', email: '', enrollmentNumber: '', courses: '' });
      setMessage({ type: 'success', text: 'Student updated' });
      load();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Student Course Manager</h1>
        <div className="search">
          <input placeholder="Search by course" value={query} onChange={e=>setQuery(e.target.value)} />
          <button onClick={handleSearch} className="btn">Search</button>
          <button onClick={()=>{setQuery(''); load();}} className="btn light">Reset</button>
        </div>
      </header>

      {message && <div className={`msg ${message.type}`}>{message.text}</div>}

      <section className="panel">
        <h2>{editing ? 'Edit Student' : 'Add Student'}</h2>
        <form onSubmit={editing ? handleUpdate : handleAdd} className="form grid">
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          <input placeholder="Enrollment No" value={form.enrollmentNumber} onChange={e=>setForm({...form,enrollmentNumber:e.target.value})} />
          <input placeholder="Courses (comma separated)" value={form.courses} onChange={e=>setForm({...form,courses:e.target.value})} />
          <div className="form-actions">
            <button type="submit" className="btn primary">{editing ? 'Update' : 'Add Student'}</button>
            {editing && <button type="button" className="btn light" onClick={()=>{setEditing(null); setForm({ name:'', email:'', enrollmentNumber:'', courses:'' });}}>Cancel</button>}
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>Students {loading ? '— loading...' : `(${students.length})`}</h2>
        <div className="list">
          {students.map(s => (
            <StudentCard key={s._id} s={s} onEdit={startEdit} onDelete={handleDelete} />
          ))}
          {!students.length && !loading && <div className="empty">No students found.</div>}
        </div>
      </section>
    </div>
  );
}
