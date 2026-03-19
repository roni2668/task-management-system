import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'OPEN' | 'DONE';
}

interface Toast {
  message: string;
  type: 'success' | 'error';
}

const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // Notification State
  const [toast, setToast] = useState<Toast | null>(null);

  // Search, Filter, and Pagination State [cite: 21, 38]
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'OPEN' | 'DONE'>('ALL');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5; // Batches of 5 tasks 

  // Edit Modal State [cite: 41]
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const navigate = useNavigate();

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchTasks = async () => {
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (statusFilter !== 'ALL') params.append('status', statusFilter);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const { data } = await api.get(`/tasks?${params.toString()}`);
      setTasks(data.data);
      setTotalPages(data.meta.totalPages || 1); // Get total pages from backend meta
    } catch (err) {
      navigate('/login');
    }
  };

  // Reset to page 1 when search or filter changes
  useEffect(() => {
    setPage(1);
  }, [searchQuery, statusFilter]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTasks();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, statusFilter, page]);

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    try {
      await api.post('/tasks', { title, description });
      setTitle('');
      setDescription('');
      fetchTasks();
      showToast("Task created successfully!");
    } catch (err) {
      showToast("Failed to create task", "error");
    }
  };

  const startEdit = (task: Task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;
    try {
      await api.patch(`/tasks/${editingTask.id}`, { 
        title: editTitle, 
        description: editDescription 
      });
      setEditingTask(null);
      fetchTasks();
      showToast("Task updated successfully!");
    } catch (err) {
      showToast("Update failed", "error");
    }
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'OPEN' ? 'DONE' : 'OPEN';
      await api.patch(`/tasks/${id}`, { status: newStatus });
      fetchTasks();
      showToast(`Task marked as ${newStatus.toLowerCase()}`);
    } catch (err) {
      showToast("Status update failed", "error");
    }
  };

  const deleteTask = async (id: string) => {
    if (window.confirm("Delete this task?")) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
        showToast("Task deleted", "success");
      } catch (err) {
        showToast("Delete failed", "error");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative">
      
      {toast && (
        <div className={`fixed top-5 right-5 z-[100] px-6 py-3 rounded-xl shadow-2xl animate-bounce text-white font-bold flex items-center gap-2 ${
          toast.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
        }`}>
          <span>{toast.type === 'success' ? '✅' : '❌'}</span>
          {toast.message}
        </div>
      )}

      <nav className="bg-white shadow-sm border-b px-8 py-4 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">MetroFlow <span className="text-indigo-600">AI</span></span>
        </div>
        <button onClick={handleLogout} className="text-sm font-medium text-slate-500 hover:text-red-600 transition-colors">
          Logout →
        </button>
      </nav>

      <main className="flex-grow p-6 lg:p-12 max-w-6xl mx-auto w-full">
        <div className="mb-8 flex flex-col md:flex-row gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex-grow relative">
            <span className="absolute left-3 top-3 text-slate-400">🔍</span>
            <input 
              type="text"
              placeholder="Search tasks by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
          >
            <option value="ALL">All Status</option>
            <option value="OPEN">Open Only</option>
            <option value="DONE">Completed Only</option>
          </select>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-28">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 text-center">Create New Task</h2>
              <form onSubmit={addTask} className="space-y-4">
                <input 
                  value={title} onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task Title" 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  required 
                />
                <textarea 
                  value={description} onChange={(e) => setDescription(e.target.value)}
                  placeholder="Description..." 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none h-24"
                />
                <button className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95">
                  Add to Queue
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex justify-between items-end">
              <h2 className="text-2xl font-bold text-slate-800">Your Tasks</h2>
              <span className="text-sm text-slate-500 font-medium">Page {page} of {totalPages}</span>
            </div>

            <div className="space-y-4">
              {tasks.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200 text-slate-400">
                  No matching tasks found.
                </div>
              ) : (
                tasks.map((task) => (
                  <div key={task.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex justify-between items-center hover:shadow-md transition-all">
                    <div className="flex gap-4 items-start">
                      <button 
                        onClick={() => toggleStatus(task.id, task.status)}
                        className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          task.status === 'DONE' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'
                        }`}
                      >
                        {task.status === 'DONE' && '✓'}
                      </button>
                      <div>
                        <h3 className={`font-semibold text-lg ${task.status === 'DONE' ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                          {task.title}
                        </h3>
                        <p className="text-slate-500 text-sm">{task.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEdit(task)} className="p-2 text-slate-400 hover:text-indigo-600" title="Edit">✏️</button>
                      <button onClick={() => deleteTask(task.id)} className="p-2 text-slate-300 hover:text-red-500" title="Delete">🗑️</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* --- PAGINATION CONTROLS  --- */}
            <div className="flex justify-center items-center gap-4 mt-4">
              <button 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-semibold disabled:opacity-50 hover:bg-slate-50 transition-colors"
              >
                ← Previous
              </button>
              <span className="text-slate-800 font-bold">Page {page}</span>
              <button 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-semibold disabled:opacity-50 hover:bg-slate-50 transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </main>

      {editingTask && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Update Task</h2>
            <form onSubmit={saveEdit} className="space-y-4">
              <input 
                value={editTitle} onChange={(e) => setEditTitle(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                required 
              />
              <textarea 
                value={editDescription} onChange={(e) => setEditDescription(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none h-32"
              />
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setEditingTask(null)} className="flex-1 py-3 text-slate-600 font-bold border border-slate-200 rounded-xl hover:bg-slate-50">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;