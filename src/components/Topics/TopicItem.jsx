import React, { useState, useCallback } from 'react';
import { Pencil, Trash2, Bookmark, BookmarkCheck, CheckCircle2, Circle, BookOpen, CreditCard } from 'lucide-react';
import Badge from '../UI/Badge';
import { toast } from 'react-toastify';
import { getSubjectBg } from '../../utils/helpers';
import { useAI } from '../../hooks/useAI';
import AIResultModal from '../AI/AIResultModal';

const getStatusColor = (status) => {
  switch (status) {
    case 'Completed':      return 'emerald';
    case 'In Progress':    return 'blue';
    case 'Needs Revision': return 'amber';
    default:               return 'slate';
  }
};

const getDifficultyColor = (diff) => {
  switch (diff) {
    case 'Hard':   return 'rose';
    case 'Medium': return 'indigo';
    case 'Easy':   return 'emerald';
    default:       return 'slate';
  }
};

const TopicItem = ({ topic, onEdit, onDelete, onUpdate, tasks = [], onUpdateTask, subjectColor }) => {
  const isCompleted = topic.status === 'Completed';
  const isRevision  = topic.status === 'Needs Revision';

  // AI state
  const { generateSummary, generateFlashcards, apiKey } = useAI();
  const [modal, setModal] = useState({ open: false, type: null, loading: false, result: null, error: null });

  const openAI = useCallback(async (type) => {
    if (!apiKey) {
      toast.warning('⚙️ No API key set. Click the settings icon in the top bar.');
      return;
    }
    setModal({ open: true, type, loading: true, result: null, error: null });
    const content = topic.content || '';
    const { result, error } = type === 'summary'
      ? await generateSummary(topic.name, content)
      : await generateFlashcards(topic.name, content);
    setModal(prev => ({ ...prev, loading: false, result, error }));
  }, [apiKey, topic.name, topic.content, generateSummary, generateFlashcards]);

  const closeModal = useCallback(() => setModal({ open: false, type: null, loading: false, result: null, error: null }), []);

  const handleToggleComplete = (e) => {
    e.stopPropagation();

    if (isCompleted) {
      onUpdate(topic.id, { status: 'Not Started' });
      toast.success('Topic marked as not started.');
      return;
    }

    const topicTasks = tasks.filter(t => t.topicId === topic.id);
    const pendingTasks = topicTasks.filter(t => t.status !== 'Completed');

    if (pendingTasks.length > 0) {
      toast.warning(
        `⚠️ ${pendingTasks.length} task${pendingTasks.length > 1 ? 's' : ''} still pending under this topic. Complete ${pendingTasks.length > 1 ? 'them' : 'it'} first!`,
        { autoClose: 4000 }
      );
      return;
    }

    onUpdate(topic.id, { status: 'Completed' });
    topicTasks.forEach(t => {
      if (t.status !== 'Completed') onUpdateTask(t.id, { status: 'Completed' });
    });
    toast.success('✅ Topic marked as completed!');
  };

  const handleToggleRevision = (e) => {
    e.stopPropagation();
    const newStatus = isRevision ? 'Not Started' : 'Needs Revision';
    onUpdate(topic.id, { status: newStatus });
    toast.info(isRevision ? 'Removed from revision.' : '🔖 Added to revision list!');
  };

  const cardBg = isCompleted
    ? 'border-emerald-200 bg-emerald-50/30'
    : isRevision
    ? 'border-brand-400 bg-brand-50/50'
    : 'border-brand-200';

  const subjectBgStyle = getSubjectBg(subjectColor, 0.22);

  return (
    <>
      <div
        className={`relative flex items-center justify-between p-4 border rounded-lg shadow-sm hover:shadow hover:-translate-y-0.5 transition-all group overflow-hidden ${cardBg}`}
        style={subjectBgStyle}
      >
        {/* Left accent strip */}
        {isCompleted && <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />}
        {isRevision  && <div className="absolute top-0 left-0 w-1 h-full bg-brand-600" />}

        {/* Main content */}
        <div className="flex flex-col flex-1 truncate pl-2 pr-3">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h4 className={`font-medium truncate mr-1 ${isCompleted ? 'line-through text-brand-400' : 'text-brand-950'}`}>
              {topic.name}
            </h4>
            <Badge color={getStatusColor(topic.status)} className="shrink-0">{topic.status}</Badge>
            <Badge color={getDifficultyColor(topic.difficulty)} className="shrink-0">{topic.difficulty}</Badge>
          </div>
          {topic.notes && (
            <p className="text-sm text-brand-600 truncate">{topic.notes}</p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1 shrink-0">

          {/* AI — Summary */}
          <button
            onClick={(e) => { e.stopPropagation(); openAI('summary'); }}
            title="Generate AI Summary"
            className="p-1.5 rounded-lg text-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
          >
            <BookOpen className="w-4 h-4" />
          </button>

          {/* AI — Flashcards */}
          <button
            onClick={(e) => { e.stopPropagation(); openAI('flashcards'); }}
            title="Generate Flashcards"
            className="p-1.5 rounded-lg text-violet-400 hover:text-violet-600 hover:bg-violet-50 transition-all"
          >
            <CreditCard className="w-4 h-4" />
          </button>

          {/* Revision toggle */}
          <button
            onClick={handleToggleRevision}
            title={isRevision ? 'Remove from revision' : 'Mark for revision'}
            className={`p-1.5 rounded-lg transition-all ${
              isRevision
                ? 'text-brand-600 bg-brand-100 hover:bg-brand-200'
                : 'text-brand-400 hover:text-brand-600 hover:bg-brand-100'
            }`}
          >
            {isRevision
              ? <BookmarkCheck className="w-4 h-4" />
              : <Bookmark className="w-4 h-4" />
            }
          </button>

          {/* Complete toggle */}
          <button
            onClick={handleToggleComplete}
            title={isCompleted ? 'Mark as not started' : 'Mark as completed'}
            className={`p-1.5 rounded-lg transition-all ${
              isCompleted
                ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                : 'text-brand-400 hover:text-emerald-600 hover:bg-emerald-50'
            }`}
          >
            {isCompleted
              ? <CheckCircle2 className="w-4 h-4" />
              : <Circle className="w-4 h-4" />
            }
          </button>

          {/* Edit / Delete (hover-only) */}
          <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity bg-brand-50 rounded-md p-0.5 border border-brand-100 ml-1">
            <button
              onClick={() => onEdit(topic)}
              className="p-1.5 text-brand-400 hover:text-brand-700 hover:bg-brand-100 rounded transition-colors"
              title="Edit Topic"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(topic.id)}
              className="p-1.5 text-brand-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
              title="Delete Topic"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* AI Modal */}
      <AIResultModal
        isOpen={modal.open}
        onClose={closeModal}
        type={modal.type}
        name={topic.name}
        loading={modal.loading}
        result={modal.result}
        error={modal.error}
      />
    </>
  );
};

export default TopicItem;
