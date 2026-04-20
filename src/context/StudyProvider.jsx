import React, { useState, useEffect } from 'react';
import { StudyContext } from './StudyContext';

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
}

export const StudyProvider = ({ children }) => {
  const [subjects, setSubjects] = useLocalStorage('sb_subjects', []);
  const [topics, setTopics] = useLocalStorage('sb_topics', []);
  const [tasks, setTasks] = useLocalStorage('sb_tasks', []);
  const [settings, setSettings] = useLocalStorage('sb_settings', { openaiKey: '' });

  return (
    <StudyContext.Provider value={{
      subjects, setSubjects,
      topics, setTopics,
      tasks, setTasks,
      settings, setSettings
    }}>
      {children}
    </StudyContext.Provider>
  );
};
