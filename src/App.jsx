import { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle, ListChecks, Calendar } from 'lucide-react';
import './App.css';

function App() {
  // Initialize state: Check LocalStorage first, otherwise start with an empty array
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('workflow-tasks');
    try {
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (e) {
      return [];
    }
  });

  const [taskInput, setTaskInput] = useState('');
  const [priority, setPriority] = useState('Medium');

  // Automatically save to LocalStorage whenever the 'tasks' array changes
  useEffect(() => {
    localStorage.setItem('workflow-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    const newTask = { 
      id: Date.now(), 
      text: taskInput, 
      priority: priority,
      completed: false, 
      timestamp: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) 
    };

    setTasks([...tasks, newTask]);
    setTaskInput('');
    setPriority('Medium'); // Reset priority to default after adding
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Logic to calculate stats
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="app-container">
      <div className="glass-card">
        <header className="header">
          <div className="title-section">
            <div className="icon-box"><ListChecks size={24} color="#fff" /></div>
            <div>
              <h1>Project Hub</h1>
              <p className="subtitle">Workflow Management</p>
            </div>
          </div>
          <div className="progress-pill">
            {completedCount}/{tasks.length} Done
          </div>
        </header>

        <form onSubmit={addTask} className="input-group-container">
          <div className="input-row">
            <input
              type="text"
              placeholder="Add a new project task..."
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
            />
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              className="priority-select"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button type="submit" className="add-btn">
              <Plus size={20} />
            </button>
          </div>
        </form>

        <div className="task-scroll-area">
          {tasks.length === 0 ? (
            <div className="empty-state">No active tasks. Start building!</div>
          ) : (
            <ul className="task-list">
              {tasks.map(task => (
                <li key={task.id} className={task.completed ? 'task-item completed' : 'task-item'}>
                  <button className="check-btn" onClick={() => toggleComplete(task.id)}>
                    {task.completed ? (
                      <CheckCircle size={20} color="#2ecc71" />
                    ) : (
                      <Circle size={20} color="#cbd5e0" />
                    )}
                  </button>
                  
                  <div className="task-info">
                    <div className="task-top-row">
                      <span className="task-text">{task.text}</span>
                      {/* Added Fallback logic (|| 'Medium') to prevent crashes from old data */}
                      <span className={`priority-badge ${(task.priority || 'Medium').toLowerCase()}`}>
                        {task.priority || 'Medium'}
                      </span>
                    </div>
                    <span className="task-meta"><Calendar size={12} /> {task.timestamp}</span>
                  </div>

                  <button className="del-btn" onClick={() => deleteTask(task.id)}>
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;