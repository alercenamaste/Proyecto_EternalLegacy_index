import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  email: string | null;
  setEmail: (email: string | null) => void;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  errorMessage: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [email, setEmailState] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const setEmail = (newEmail: string | null) => {
    setEmailState(newEmail);
    if (newEmail && newEmail.trim() !== '' && newEmail !== 'null') {
      localStorage.setItem('email', newEmail.trim());
    } else {
      localStorage.removeItem('email');
    }
  };

  // Cargar estado inicial desde localStorage
  useEffect(() => {
    const storedAuth = localStorage.getItem('isAuthenticated');
    const storedEmail = localStorage.getItem('email');

    setIsAuthenticated(storedAuth === 'true');
    if (storedEmail && storedEmail !== 'null') {
      setEmailState(storedEmail);
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch('http://ec2-13-58-151-36.us-east-2.compute.amazonaws.com:8080/api/v1/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.message === 'Login successful') {
          setIsAuthenticated(true);
          localStorage.setItem('isAuthenticated', 'true');

          // Guarda email que devuelve el backend en React state y localStorage
          const returnedEmail = data.email && data.email !== 'null' ? data.email.trim() : null;
          if (returnedEmail) {
            setEmail(returnedEmail);
          } else {
            const fallbackEmail = localStorage.getItem('email');
            if (fallbackEmail && fallbackEmail !== 'null') {
              setEmailState(fallbackEmail);
            }
          }

          setErrorMessage('');
          return true;
        }
      }

      setErrorMessage('Incorrect username or password');
    } catch (error) {
      console.error('Login error:', error);
      setErrorMessage('Login failed due to network or server error');
    }

    setIsAuthenticated(false);
    localStorage.setItem('isAuthenticated', 'false');
    localStorage.removeItem('email'); // limpiar si falla
    setEmailState(null);
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setEmailState(null);

    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('email');
  };

  if (loading) {
    return <p>Cargando sesión...</p>;
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, email, setEmail, login, logout, errorMessage }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

/*
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (username: string, password: string) => {
    if (username === 'Admin' && password === '123') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

*/