import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('accessToken', data.accessToken);
      navigate('/dashboard');
    } catch (err) {
      alert("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-white">
      {/* --- LEFT SIDE: THE VISUAL ASPECT --- */}
      <div className="hidden lg:flex w-1/2 bg-indigo-600 items-center justify-center p-12 relative overflow-hidden">
        {/* Decorative Background Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-700 rounded-full translate-x-1/3 translate-y-1/3 opacity-50"></div>
        
        <div className="relative z-10 text-white max-w-md">
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Task Management <br/> System
          </h1>
          <p className="text-indigo-100 text-lg mb-8">
            Streamline your workflow, track project progress, and boost your productivity with our enterprise-grade solution.
          </p>
          <div className="flex gap-4">
            <div className="h-1 w-12 bg-white rounded-full"></div>
            <div className="h-1 w-4 bg-indigo-300 rounded-full"></div>
            <div className="h-1 w-4 bg-indigo-300 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: THE LOGIN FORM --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          {/* Mobile Header (Only visible on small screens) */}
          <div className="lg:hidden mb-8 text-center">
            <h1 className="text-3xl font-bold text-indigo-600">Task Management</h1>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-xl shadow-slate-200 border border-slate-100">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-slate-800">Welcome Back</h2>
              <p className="text-slate-500 mt-2">Please enter your details to sign in.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400"
                  onChange={(e) => setEmail(e.target.value)} 
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  onChange={(e) => setPassword(e.target.value)} 
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-slate-600 cursor-pointer">
                  <input type="checkbox" className="mr-2 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  Remember me
                </label>
                <a href="#" className="text-indigo-600 font-semibold hover:underline">Forgot password?</a>
              </div>

              <button 
                disabled={loading}
                className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] disabled:opacity-70"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>

            <div className="mt-8 text-center text-slate-600">
              <span>New to the platform? </span>
              <Link to="/register" className="text-indigo-600 font-bold hover:underline">
                Create an account
              </Link>
            </div>
          </div>

          <p className="mt-8 text-center text-slate-400 text-xs uppercase tracking-widest">
            © 2026 MetroFlow AI • Enterprise Security Verified
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;