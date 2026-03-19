import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register'; // New Import
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect base URL to login */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Login Screen */}
        <Route path="/login" element={<Login />} />

        {/* Register Screen */}
        <Route path="/register" element={<Register />} />
        
        {/* The Dashboard (Task Manager) */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;