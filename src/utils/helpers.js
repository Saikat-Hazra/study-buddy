import { v4 as uuidv4 } from 'uuid';

export const generateId = () => {
    return uuidv4();
};

export const classNames = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

// Subject colour palette — hex values chosen by the user
export const SUBJECT_COLOR_MAP = {
  slate:   '#9b8fd2',
  indigo:  '#8c5bcd',
  emerald: '#8eabc9',
  rose:    '#d45bcb',
  amber:   '#d4a899',
  blue:    '#6e5bff',
};

/**
 * Returns an inline style object with the subject color as the background.
 * @param {string} colorKey  - e.g. 'indigo'
 * @param {number} alpha     - 0–1 opacity (default 0.18 for cards)
 */
export const getSubjectBg = (colorKey, alpha = 0.18) => {
  const hex = SUBJECT_COLOR_MAP[colorKey];
  if (!hex) return {};
  // Parse hex → rgb
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { backgroundColor: `rgba(${r}, ${g}, ${b}, ${alpha})` };
};

/**
 * Returns the solid hex for a subject color key (for headers / full-bg use).
 */
export const getSubjectHex = (colorKey) => SUBJECT_COLOR_MAP[colorKey] || null;

