import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [status, setStatus] = useState("Chargement...");

  async function loadTasks() {
    try {
      const res = await fetch(`${API_URL}/api/tasks`);
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : []);
      setStatus("Connecte au Backend & PostgreSQL");
    } catch {
      setStatus("Erreur de connexion au Backend");
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch(`${API_URL}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });
    setTitle("");
    loadTasks();
  }

  async function handleToggle(task) {
    await fetch(`${API_URL}/api/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed })
    });
    loadTasks();
  }

  async function handleSaveEdit(id) {
    if (!editingTitle.trim()) return;
    await fetch(`${API_URL}/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editingTitle })
    });
    setEditingId(null);
    setEditingTitle("");
    loadTasks();
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}/api/tasks/${id}`, { method: "DELETE" });
    loadTasks();
  }

  return (
    <main style={{ maxWidth: 640, margin: "40px auto", fontFamily: "sans-serif", padding: 16 }}>
      <h1>Mini-Projet DevOps — Gestion des Taches</h1>
      <p><strong>Etat :</strong> {status}</p>

      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nouvelle tache..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>Ajouter</button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              padding: "8px 0",
              borderBottom: "1px solid #ddd"
            }}
          >
            {editingId === task.id ? (
              <>
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  style={{ flex: 1, padding: 6 }}
                />
                <button onClick={() => handleSaveEdit(task.id)}>Enregistrer</button>
                <button onClick={() => setEditingId(null)}>Annuler</button>
              </>
            ) : (
              <>
                <span
                  onClick={() => handleToggle(task)}
                  style={{
                    cursor: "pointer",
                    textDecoration: task.completed ? "line-through" : "none",
                    flex: 1
                  }}
                >
                  {task.completed ? "[OK] " : "[ ] "}
                  {task.title}
                </span>
                <button
                  onClick={() => {
                    setEditingId(task.id);
                    setEditingTitle(task.title);
                  }}
                >
                  Modifier
                </button>
                <button onClick={() => handleDelete(task.id)}>Supprimer</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
