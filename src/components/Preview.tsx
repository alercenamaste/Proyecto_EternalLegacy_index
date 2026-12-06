import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validación básica
    if (!account || !password || !fullName || !email) {
      setError('Please fill in all fields');
      return;
    }

    const userData = {
      account,
      password,
      fullName,
      email
    };

    try {/* aca colocar la llamada al servico web */
      const response = await fetch('http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/insertRegister', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error('Registration failed');
      }
       
       // Imprimir la respuesta en la consola
        const responseData = await response.json();
        console.log('Response:', responseData);
      // Registro exitoso
      navigate('/Login'); // Redirige a login tras registrarse
    } catch (error) {
      setError('Error registering user');
    }
  };

  return (
    <div className="min-h-screen bg-[#f1dac4] flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-xl w-96 space-y-6">
        <h2 className="text-2xl font-bold text-center text-[#161b33]">Register</h2>

        {error && <div className="text-red-500 text-sm text-center">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#161b33]">Account</label>
            <input
              type="text"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md"
              placeholder="Your account name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#161b33]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md"
              placeholder="Password"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#161b33]">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#161b33]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md"
              placeholder="you@example.com"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-[#474973] hover:bg-[#161b33] text-white rounded-md"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
