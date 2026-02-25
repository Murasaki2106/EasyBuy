import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(undefined);

const SESSION_DURATION = 5 * 60; // 5 minutes in seconds

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sessionTimeLeft, setSessionTimeLeft] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    const sessionExpiry = localStorage.getItem('sessionExpiry');

    if (storedUser && sessionExpiry) {
      const now = Date.now();
      const expiryTime = parseInt(sessionExpiry, 10);
      
      if (now < expiryTime) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
        setSessionTimeLeft(Math.floor((expiryTime - now) / 1000));
      } else {
        logout();
      }
    }
  }, []);

  useEffect(() => {
    let timer;
    if (isAuthenticated && sessionTimeLeft > 0) {
      timer = setInterval(() => {
        setSessionTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isAuthenticated, sessionTimeLeft]);

  useEffect(() => {
    if (isAuthenticated && sessionTimeLeft <= 0) {
      logout();
    }
  }, [isAuthenticated, sessionTimeLeft]);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u) => u.email === email && u.password === password);
    
    if (foundUser) {
      const expiry = Date.now() + SESSION_DURATION * 1000;
      localStorage.setItem('currentUser', JSON.stringify({ name: foundUser.name, email: foundUser.email }));
      localStorage.setItem('sessionExpiry', expiry.toString());
      setUser({ name: foundUser.name, email: foundUser.email });
      setIsAuthenticated(true);
      setSessionTimeLeft(SESSION_DURATION);
      navigate('/dashboard');
    } else {
      throw new Error('Invalid email or password');
    }
  };

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u) => u.email === email)) {
      throw new Error('Email already registered');
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    navigate('/login');
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('sessionExpiry');
    setUser(null);
    setIsAuthenticated(false);
    setSessionTimeLeft(0);
    navigate('/login');
  };

  const updateUser = (name, email) => {
    if (user) {
      const updatedUser = { ...user, name, email };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout, updateUser, sessionTimeLeft }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
