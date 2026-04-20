import React, { useState, useCallback } from 'react';
import { Pencil, Trash2, Calendar, AlertCircle, CheckCircle2, Circle, Bookmark, BookmarkCheck, BookOpen, CreditCard } from 'lucide-react';
import Badge from '../UI/Badge';
import { useSubjects } from '../../hooks/useSubjects';
import { useTopics } from '../../hooks/useTopics';
import { formatDate } from '../../utils/dateHelpers';
import { useTasks } from '../../hooks/useTasks';
import { toast } from 'react-toastify';
import { getSubjectBg } from '../../utils/helpers';
import { useAI } from '../../hooks/useAI';
import AIResultModal from '../AI/AIResultModal';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const { subjects } = useSubjects();
  const { topics } = useTopics();
  const { checkTaskStatus, updateTask } = useTasks();
  const { generateSummary, generateFlashcards, apiKey } = useAI();

  const subject = subjects.find(s => s.id === task.subjectId);
  const topic   = topics.find(t => t.id === task.topicId);

  const currentStatus = checkTaskStatus(task);
  const isCompleted   = task.status === 'Completed';
  const isRevision    = task.status === 'Revision';
  const overdue       = currentStatus === 'Overdue';

  // AI modal state
  const [modal, setModal] = useState({ open: false, type: null, loading: false, result: null, error: null });

  /** The context name sent to GPT — prefer topic name, fallback to task title */
  const aiContextName = topic?.name || task.title;

  const openAI = useCallback(async (type) => {
    if (!apiKey) {
      toast.warning('⚙️ No API key set. Click the settings icon in the top bar.');
      return;
    }
    setModal({ open: true, type, loading: true, result: null, error: null });
    // Prefer task's own content, fall back to the linked topic's content
    const content = task.content || topic?.content || '';
    console.log('Content being passed to generateFlashcards:', content);
    const { result, error } = type === 'summary'
      ? await generateSummary(aiContextName, content)
      : await generateFlashcards(aiContextName, content);
    setModal(prev => ({ ...prev, loading: false, result, error }));
  }, [apiKey, aiContextName, task.content, topic, generateSummary, generateFlashcards]);

  const closeModal = useCallback(() => setModal({ open: false, type: null, loading: false, result: null, error: null }), []);

  const statusColors = {
    'Completed':   'emerald',
    'Revision':    'indigo',
    'Overdue':     'rose',
    'In Progress': 'blue',
    'Not Started': 'slate',
  };

  const priorityStyles = {
    High:   'bg-rose-100 text-rose-700 border border-rose-200',
    Medium: 'bg-amber-100 text-amber-700 border border-amber-200',
    Low:    'bg-emerald-100 text-emerald-700 border border-emerald-200',
  };
  const priorityCls = priorityStyles[task.priority] || 'bg-brand-100 text-brand-800 border border-brand-200';

  const handleToggleComplete = (e) => {
    e.stopPropagation();
    const newStatus = isCompleted ? 'Not Started' : 'Completed';
    updateTask(task.id, { status: newStatus });
    toast.success(isCompleted ? 'Task marked as not started.' : '✅ Task marked as completed!');
  };

  const handleToggleRevision = (e) => {
    e.stopPropagation();
    const newStatus = isRevision ? 'Not Started' : 'Revision';
    updateTask(task.id, { status: newStatus });
    toast.info(isRevision ? 'Removed from revision.' : '🔖 Added to revision list!');
  };

  const cardBorder = isCompleted
    ? 'border-emerald-200 bg-emerald-50/20'
    : isRevision
    ? 'border-brand-400 bg-brand-50/40'
    : overdue
    ? 'border-rose-200 bg-rose-50/30'
    : 'border-brand-200';

  const subjectBgStyle = getSubjectBg(subject?.color, 0.20);

  return (
    <>
      <div
        className={`p-4 border rounded-xl shadow-sm hover:shadow-md transition-all group relative overflow-hidden ${cardBorder}`}
        style={subjectBgStyle}
      >
        {/* Left accent strip */}
        {overdue && !isCompleted && <div className="absolute top-0 left-0 w-1 h-full bg-rose-500" />}
        {isRevision               && <div className="absolute top-0 left-0 w-1 h-full bg-brand-600" />}
        {isCompleted              && <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />}

        {/* Header row */}
        <div className="flex justify-between items-start mb-2 pl-2">
          <h3 className={`font-semibold text-base pr-8 leading-snug ${isCompleted ? 'text-brand-400 line-through' : 'text-brand-950'}`}>
            {task.title}
          </h3>
          <Badge color={statusColors[currentStatus] || 'slate'}>{currentStatus}</Badge>
        </div>

        {/* Subject / Topic meta */}
        <div className="flex items-center text-sm text-brand-700 mb-4 pl-2 gap-1.5">
          <Badge color={subject?.color || 'slate'} className="px-1.5 py-0 hidden sm:inline-flex capitalize shrink-0">
            {subject ? subject.name : 'Unknown'}
          </Badge>
          <span className="truncate max-w-[200px] text-brand-600">{topic ? topic.name : 'Unknown Topic'}</span>
        </div>

        {/* Footer row */}
        <div className="flex items-center justify-between pl-2 pt-3 border-t border-brand-100">
          {/* Priority + Deadline */}
          <div className="flex items-center gap-3 text-xs text-brand-700">
            <span className={`flex items-center gap-1 font-medium px-2 py-1 rounded text-xs ${priorityCls}`}>
              <AlertCircle className="w-3 h-3" /> {task.priority}
            </span>
            <span className={`flex items-center gap-1 ${overdue && !isCompleted ? 'text-rose-600 font-semibold' : ''}`}>
              <Calendar className="w-3 h-3" /> {formatDate(task.deadline)}
            </span>
          </div>

          {/* Quick-action buttons */}
          <div className="flex items-center gap-1">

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
          </div>
        </div>

        {/* Hover edit/delete overlay */}
        <div className="absolute top-3 right-3 flex items-center opacity-0 group-hover:opacity-100 transition-opacity bg-brand-50/90 shadow-sm backdrop-blur rounded p-0.5 border border-brand-100">
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(task); }}
            className="p-1.5 text-brand-400 hover:text-brand-700 hover:bg-brand-100 rounded transition-colors"
            title="Edit Task"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
            className="p-1.5 text-brand-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
            title="Delete Task"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* AI Modal */}
      <AIResultModal
        isOpen={modal.open}
        onClose={closeModal}
        type={modal.type}
        name={aiContextName}
        loading={modal.loading}
        result={modal.result}
        error={modal.error}
      />
    </>
  );
};

export default TaskCard;
