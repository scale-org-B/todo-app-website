import React, { useState, useEffect } from 'react';
import './App.css';

const BACKEND_URL = "https://todo-app-backend-dssw.onrender.com";

// ✅ Kullanıcı ekleme formu
function UserForm({ onAdd }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    await onAdd(name, email);
    setName('');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <input
        type="text"
        placeholder="İsim"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Kullanıcı Ekle</button>
    </form>
  );
}

// ✅ Todo ekleme formu
function TodoForm({ onAdd, selectedUser }) {
  const [title, setTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !selectedUser) return;
    await onAdd(title, selectedUser);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Yeni görev ekle..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <button type="submit">Ekle</button>
    </form>
  );
}

// ✅ Todo tek item
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      <span className="todo-title">
        {todo.title}
        {todo.user && ` — ${todo.user.name}`}
      </span>
      <button onClick={() => onDelete(todo.id)} className="delete-button">❌</button>
    </div>
  );
}

// ✅ Ana uygulama
function App() {
  const [todos, setTodos] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [loading, setLoading] = useState(true);

  // ---- API Çağrıları ----
  const fetchTodos = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/todos`);
      if (res.ok) setTodos(await res.json());
    } catch (err) {
      console.error("Todos yüklenemedi:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/users`);
      if (res.ok) setUsers(await res.json());
    } catch (err) {
      console.error("Kullanıcılar yüklenemedi:", err);
    }
  };

  const addUser = async (name, email) => {
    try {
      const res = await fetch(`${BACKEND_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
      if (res.ok) fetchUsers();
    } catch (err) {
      console.error("Kullanıcı eklenemedi:", err);
    }
  };

  const addTodo = async (title, userId) => {
    try {
      const res = await fetch(`${BACKEND_URL}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, completed: false, userId }),
      });
      if (res.ok) fetchTodos();
    } catch (err) {
      console.error("Todo eklenemedi:", err);
    }
  };

  const toggleTodo = async (id) => {
    try {
      const res = await fetch(`${BACKEND_URL}/todos/${id}/toggle`, { method: 'PUT' });
      if (res.ok) fetchTodos();
    } catch (err) {
      console.error("Todo güncellenemedi:", err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const res = await fetch(`${BACKEND_URL}/todos/${id}`, { method: 'DELETE' });
      if (res.ok) fetchTodos();
    } catch (err) {
      console.error("Todo silinemedi:", err);
    }
  };

  // ---- İlk yükleme ----
  useEffect(() => {
    fetchTodos();
    fetchUsers();
  }, []);

  // ---- UI ----
  if (loading) return <div className="loading">Yükleniyor...</div>;

  return (
    <div className="App">
      <h1>🚀 Ozgur's To-Do App</h1>

      {/* Kullanıcı seçici */}
      <div className="user-selector">
        <select
          value={selectedUserId}
          onChange={(e) => setSelectedUserId(e.target.value)}
        >
          <option value="">Kullanıcı seç</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
      </div>

      {/* Kullanıcı ekleme */}
      <h2>Kullanıcılar</h2>
      <UserForm onAdd={addUser} />
      <div className="user-list">
        {users.map((u) => (
          <div key={u.id} className="bubble">{u.name} ({u.email})</div>
        ))}
      </div>

      {/* Todo ekleme */}
      <h2>Görevler</h2>
      <TodoForm onAdd={addTodo} selectedUser={selectedUserId} />

      {/* Todo listesi */}
      <div className="todo-list">
        {todos.length > 0 ? (
          todos.map((t) => (
            <TodoItem
              key={t.id}
              todo={t}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        ) : (
          <p className="empty-message">Henüz görev yok ✅</p>
        )}
      </div>
    </div>
  );
}

export default App;
