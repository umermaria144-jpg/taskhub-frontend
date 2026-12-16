

import { useState, useEffect } from 'react'
import './App.css'

const API_URL = '/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [task, setTask] = useState('')
  const [error, setError] = useState('')

  const loadTasks = async () => {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Failed to load tasks')

      const data = await response.json()
      setTasks(data)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const addTask = async () => {
    if (!task.trim()) return

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: task })
      })

      if (!response.ok) throw new Error('Could not add task')

      setTask('')
      await loadTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Could not delete task')

      await loadTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const toggleTask = async (item) => {
    try {
      const response = await fetch(`${API_URL}/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ done: !item.done })
      })

      if (!response.ok) throw new Error('Could not update task')

      await loadTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>TaskHub</h2>
        <p>Dashboard</p>
        <p>My Tasks</p>
      </aside>

      <main className="main">
        <h1>My Dashboard</h1>
        <p>Manage your daily tasks easily.</p>

        <div className="task-input">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        {error && <p className="empty">{error}</p>}

        <h2>My Tasks ({tasks.length})</h2>

        {tasks.length === 0 ? (
          <p className="empty">No tasks yet. Add your first task!</p>
        ) : (
          tasks.map(item => (
            <div className="task-card" key={item.id}>
              <span
                className={item.done ? 'completed' : ''}
                onClick={() => toggleTask(item)}
              >
                {item.title}
              </span>

              <button onClick={() => deleteTask(item.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </main>
    </div>
  )
}

export default App
