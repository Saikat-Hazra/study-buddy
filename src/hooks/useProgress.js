import { useContext, useMemo } from 'react';
import { StudyContext } from '../context/StudyContext';
import { isOverdue } from '../utils/dateHelpers';

export const useProgress = () => {
  const { subjects, topics, tasks } = useContext(StudyContext);

  const stats = useMemo(() => {
    const totalSubjects = subjects.length;
    const totalTopics = topics.length;
    const totalTasks = tasks.length;
    
    let completedTasks = 0;
    let pendingTasks = 0;
    let overdueTasks = 0;
    let revisionTasks = 0;

    tasks.forEach(task => {
      if (task.status === 'Completed') completedTasks++;
      else if (task.status === 'Revision') revisionTasks++;
      else if (isOverdue(task.deadline)) overdueTasks++;
      else pendingTasks++;
    });

    return { totalSubjects, totalTopics, totalTasks, completedTasks, pendingTasks, overdueTasks, revisionTasks };
  }, [subjects, topics, tasks]);

  const weeklyData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    // For now, generating a structured mock to show the Recharts integration
    return days.map(day => ({ 
      name: day, 
      completed: Math.floor(Math.random() * 8) + 1 
    }));
  }, []);

  return { stats, weeklyData };
};
