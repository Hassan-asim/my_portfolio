import React, { useContext, useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

const ThemeContext = React.createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load theme from localStorage first
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      // Save to localStorage
      localStorage.setItem('theme', theme);
      
      // Update Firestore settings
      updateFirestoreTheme();
    }
  }, [theme, loading]);

  const updateFirestoreTheme = async () => {
    if (!db) return;
    
    try {
      const settingsRef = doc(db, 'settings', 'global');
      await setDoc(settingsRef, { theme }, { merge: true });
    } catch (error) {
      // Silently handle Firestore errors
    }
  };

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const value = {
    theme,
    toggleTheme,
    loading
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
