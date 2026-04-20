import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';
import { generateId } from '../utils/helpers';
import { calculateRevisionDate } from '../utils/dateHelpers';

export const useTopics = () => {
  const { topics, setTopics, tasks, setTasks } = useContext(StudyContext);

  const addTopic = (topicData) => {
    const newTopic = { id: generateId(), ...topicData, createdAt: new Date().toISOString() };
    setTopics([...topics, newTopic]);
    return newTopic;
  };

  const updateTopic = (id, updatedData) => {
    setTopics(topics.map(t => {
      if (t.id === id) {
        const merged = { ...t, ...updatedData };
        // If topic marked as Completed, calculate revision target
        if (updatedData.status === 'Completed' && t.status !== 'Completed') {
          merged.revisionTarget = calculateRevisionDate(new Date().toISOString(), 3); // Revise in 3 days
        }
        return merged;
      }
      return t;
    }));
  };

  const deleteTopic = (id) => {
    setTopics(topics.filter(t => t.id !== id));
    setTasks(tasks.filter(t => t.topicId !== id));
  };

  return { topics, addTopic, updateTopic, deleteTopic };
};
