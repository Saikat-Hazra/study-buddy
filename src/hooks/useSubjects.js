import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';
import { generateId } from '../utils/helpers';

export const useSubjects = () => {
  const { subjects, setSubjects, topics, setTopics, tasks, setTasks } = useContext(StudyContext);

  const addSubject = (subjectData) => {
    const newSubject = { id: generateId(), ...subjectData, createdAt: new Date().toISOString() };
    setSubjects([...subjects, newSubject]);
    return newSubject;
  };

  const updateSubject = (id, updatedData) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
    setTopics(topics.filter(t => t.subjectId !== id));
    setTasks(tasks.filter(t => t.subjectId !== id));
  };

  return { subjects, addSubject, updateSubject, deleteSubject };
};
