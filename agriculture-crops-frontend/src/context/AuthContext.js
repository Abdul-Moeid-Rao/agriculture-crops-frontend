import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock API call - Replace with actual API
      const mockUsers = [
        {
          id: 1,
          email: 'admin@example.com',
          password: 'admin123',
          name: 'Admin User',
          role: 'admin',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
        },
        {
          id: 2,
          email: 'farmer@example.com',
          password: 'farmer123',
          name: 'John Farmer',
          role: 'farmer',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
        },
        {
          id: 3,
          email: 'broker@example.com',
          password: 'broker123',
          name: 'Sarah Broker',
          role: 'broker',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100'
        },
        {
          id: 4,
          email: 'client@example.com',
          password: 'client123',
          name: 'Mike Client',
          role: 'client',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100'
        }
      ];

      const foundUser = mockUsers.find(u => 
        u.email === email && u.password === password
      );

      if (foundUser) {
        const userData = { ...foundUser, password: undefined };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        toast.success('Login successful!');
        return { success: true, data: userData };
      } else {
        toast.error('Invalid credentials');
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      toast.error('Login failed');
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
  };

  const updateProfile = (data) => {
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    toast.success('Profile updated successfully');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};