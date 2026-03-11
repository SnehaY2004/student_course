const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080/api';

async function handleResponse(res) {
  const text = await res.text();
  try { return JSON.parse(text); } catch { return text; }
}

export async function fetchStudents() {
  const res = await fetch(`${API_BASE}/students`);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
  return handleResponse(res);
}

export async function addStudent(data) {
  try {
    const res = await fetch(`${API_BASE}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
    return handleResponse(res);
  } catch (err) {
    console.error('addStudent error:', err);
    throw err;
  }
}

export async function searchByCourse(course) {
  const res = await fetch(`${API_BASE}/students/search?course=${encodeURIComponent(course)}`);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
  return handleResponse(res);
}
