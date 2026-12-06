import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom'; // Importamos Link para la navegación

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate(); // Instancia de navigate

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const success = await login(username, password);
      if (!success) {
        setError('Invalid credentials');
      } else {
        // Redirige a /home tras inicio exitoso
        navigate('/home');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1dac4] flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-xl w-96 space-y-6">
        <div className="text-center">
          <div className="flex justify-center">
            <LogIn className="h-12 w-12 text-[#474973]" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-[#161b33]">Welcome Back</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="text-red-500 text-sm text-center">{error}</div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-[#161b33]">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md focus:outline-none focus:ring-2 focus:ring-[#474973]"
              placeholder="User"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#161b33]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md focus:outline-none focus:ring-2 focus:ring-[#474973]"
              placeholder="Password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-[#474973] hover:bg-[#161b33] text-white rounded-md transition duration-200 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Enlace de registro */}
        <div className="text-center text-sm text-[#161b33]">
          Don't have an account? 
          <Link to="/register" className="text-[#474973] hover:underline ml-1">Registry</Link>
        </div>
      </div>
    </div>
  );
}