import { format, isPast, isToday, addDays, differenceInDays, parseISO } from 'date-fns';

export const formatDate = (dateString, formatStr = 'MMM d, yyyy') => {
  if (!dateString) return '';
  try {
    return format(parseISO(dateString), formatStr);
  } catch (e) {
    return dateString;
  }
};

export const isOverdue = (dateString) => {
  if (!dateString) return false;
  try {
    const date = parseISO(dateString);
    return isPast(date) && !isToday(date);
  } catch (e) {
    return false;
  }
};

export const calculateRevisionDate = (completionDate, daysToAdd = 3) => {
  if (!completionDate) return null;
  try {
    const date = parseISO(completionDate);
    const revDate = addDays(date, daysToAdd);
    return revDate.toISOString();
  } catch (e) {
    return null;
  }
};

export const getDaysDifference = (dateString1, dateString2) => {
  try {
    return differenceInDays(parseISO(dateString1), parseISO(dateString2));
  } catch(e) {
    return 0;
  }
};
