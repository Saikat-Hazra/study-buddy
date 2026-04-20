import { useContext, useState, useCallback } from 'react';
import { StudyContext } from '../context/StudyContext';
import { aiService } from '../services/aiService';
import { toast } from 'react-toastify';

/**
 * Provides AI generation helpers (summary + flashcards) that each return
 * independent { loading, result } state via callback-based approach.
 *
 * Also exposes settings management so the Navbar settings panel can
 * read/write the API key without knowing about StudyContext directly.
 */
export const useAI = () => {
  const { settings, setSettings } = useContext(StudyContext);

  const [summaryState, setSummaryState]     = useState({ loading: false, result: null });
  const [flashcardState, setFlashcardState] = useState({ loading: false, result: null });

  const normalizeKey = useCallback((key) => {
    if (!key) return '';
    const trimmed = String(key).trim();
    // Users sometimes paste "Bearer sk-or-..." from docs/snippets
    return trimmed.replace(/^Bearer\s+/i, '');
  }, []);

  const updateApiKey = useCallback((key) => {
    setSettings(prev => ({ ...prev, openaiKey: normalizeKey(key) }));
  }, [setSettings, normalizeKey]);

  /** Generate a summary for any named topic/task. Optionally pass study content for accuracy. */
  const generateSummary = useCallback(async (name, content = '') => {
    setSummaryState({ loading: true, result: null });
    try {
      const result = await aiService.generateSummary(name, settings.openaiKey, content);
      setSummaryState({ loading: false, result });
      return { result, error: null };
    } catch (err) {
      setSummaryState({ loading: false, result: null });
      const message = err?.message || 'Failed to generate summary.';
      toast.error(message);
      return { result: null, error: message };
    }
  }, [settings.openaiKey]);

  /** Generate flashcards (array of {question, answer}) for any named topic/task. */
  const generateFlashcards = useCallback(async (name, content = '') => {
    setFlashcardState({ loading: true, result: null });
    try {
      const result = await aiService.generateFlashcards(name, settings.openaiKey, content);
      setFlashcardState({ loading: false, result });
      return { result, error: null };
    } catch (err) {
      setFlashcardState({ loading: false, result: null });
      const message = err?.message || 'Failed to generate flashcards.';
      toast.error(message);
      return { result: null, error: message };
    }
  }, [settings.openaiKey]);

  return {
    apiKey: settings.openaiKey || '',
    updateApiKey,
    generateSummary,
    generateFlashcards,
    summaryState,
    flashcardState,
  };
};
