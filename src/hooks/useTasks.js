import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';
import { generateId } from '../utils/helpers';
import { isOverdue } from '../utils/dateHelpers';

export const useTasks = () => {
  const { tasks, setTasks } = useContext(StudyContext);

  const addTask = (taskData) => {
    const newTask = { id: generateId(), ...taskData, createdAt: new Date().toISOString() };
    setTasks([...tasks, newTask]);
    return newTask;
  };

  const updateTask = (id, updatedData) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        return { ...t, ...updatedData };
      }
      return t;
    }));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const checkTaskStatus = (task) => {
    if (task.status === 'Completed') return 'Completed';
    // Tasks can be revision tasks
    if (task.status === 'Revision') return 'Revision';
    if (isOverdue(task.deadline)) return 'Overdue';
    return task.status; // Not Started, In Progress
  };

  return { tasks, addTask, updateTask, deleteTask, checkTaskStatus };
};
