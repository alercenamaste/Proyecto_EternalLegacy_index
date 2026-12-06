import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

export default function Register() {
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!account || !password || !name || !email) {
      setError('Please fill in all fields');
      return;
    }

    const userData = {
      username: account,
      password,
      name,
      email
    };
    console.log('JSON enviado al backend:', JSON.stringify(userData, null, 2));
    try {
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

      const responseData = await response.json();
      console.log('Response:', responseData);

      navigate('/Login'); // Redirige a login tras registrarse
    } catch (error) {
      console.error('Error:', error);
      setError('Error registering user');
    }
  };

  return (
    <div className="min-h-screen bg-[#f1dac4] flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-xl w-96 space-y-6">
        <div className="text-center">
          <div className="flex justify-center">
            <LogIn className="h-12 w-12 text-[#474973]" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-[#161b33]">Create Account</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          
          <div>
            <label className="block text-sm font-medium text-[#161b33]">Account</label>
            <input
              type="text"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md focus:outline-none focus:ring-2 focus:ring-[#474973]"
              placeholder="Username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#161b33]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md focus:outline-none focus:ring-2 focus:ring-[#474973]"
              placeholder="Password"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#161b33]">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md focus:outline-none focus:ring-2 focus:ring-[#474973]"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#161b33]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-[#a69cac] rounded-md focus:outline-none focus:ring-2 focus:ring-[#474973]"
              placeholder="Email Address"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-[#474973] hover:bg-[#161b33] text-white rounded-md transition duration-200 ease-in-out transform hover:scale-105"
          >
            Register
          </button>
        </form>

        <div className="text-center text-sm text-[#161b33]">
          Already have an account? 
          <a href="/login" className="text-[#474973] hover:underline ml-1">Sign In</a>
        </div>
      </div>
    </div>
  );
}
/* codigo Preview clonado
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useFiles } from '../context/FileContext'; // Importa el hook del contexto

export default function Preview() {
  const { files } = useFiles(); // Obtén los archivos directamente del contexto
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % files.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + files.length) % files.length);
  };
   
  console.log('Prueba MO:');
  if (!files || files.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-[#374342] text-lg">No files to preview</p>
      </div>
    );
  }

  const currentFile = files[currentIndex];

  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="relative w-full max-w-4xl">
        <div className="bg-white rounded-lg shadow-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#374342]">
              {currentFile.name}
            </h2>
            <div className="flex space-x-4">
              <button
                onClick={goToPrevious}
                className="p-2 rounded-full hover:bg-[#F2F2F2]"
              >
                <ChevronLeft className="h-6 w-6 text-[#374342]" />
              </button>
              <button
                onClick={goToNext}
                className="p-2 rounded-full hover:bg-[#F2F2F2]"
              >
                <ChevronRight className="h-6 w-6 text-[#374342]" />
              </button>
            </div>
          </div>

          <div className="flex justify-center items-center min-h-[400px]">
            {currentFile.type === 'image' && (
              <img
                src={currentFile.url}
                alt={currentFile.name}
                className="max-h-[400px] object-contain"
              />
            )}
            {currentFile.type === 'video' && (
              <video
                src={currentFile.url}
                controls
                className="max-h-[400px]"
              />
            )}
            {currentFile.type === 'audio' && (
              <div className="w-full max-w-md">
                <audio src={currentFile.url} controls className="w-full" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center space-x-2">
        {files.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex ? 'bg-[#374342]' : 'bg-[#899B9F]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
*/