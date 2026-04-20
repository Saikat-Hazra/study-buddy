import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import AnimatedCard from '../UI/AnimatedCard';
import Badge from '../UI/Badge';
import { useTopics } from '../../hooks/useTopics';
import { getSubjectBg, getSubjectHex } from '../../utils/helpers';

const SubjectCard = ({ subject, onEdit, onDelete, onClick, delay = 0 }) => {
  const { topics } = useTopics();

  const subjectTopics = topics.filter(t => t.subjectId === subject.id);
  const completedCount = subjectTopics.filter(t => t.status === 'Completed').length;
  const totalCount = subjectTopics.length;
  const pct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // Hue sweeps 0° (red) → 120° (green) as pct goes 0 → 100
  const barColor = `hsl(${Math.round(pct * 1.2)}, 78%, 42%)`;
  const trackColor = `hsl(${Math.round(pct * 1.2)}, 78%, 88%)`;

  // Subject colour theming
  const subjectHex = getSubjectHex(subject.color);
  const cardBgStyle = getSubjectBg(subject.color, 0.55);  // vivid card background
  const borderStyle = subjectHex ? { borderTopColor: subjectHex, borderTopWidth: '4px' } : {};

  return (
    <div className="relative group">
      <AnimatedCard 
        delay={delay} 
        hover={true} 
        className="p-5 h-full flex flex-col justify-between border-t-4"
        style={{ ...cardBgStyle, ...borderStyle }}
        onClick={() => onClick && onClick(subject)}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1 min-w-0 pr-2">
            <h3 className="text-lg font-bold text-brand-950 group-hover:text-brand-600 transition-colors truncate">
              {subject.name}
            </h3>
            <p className="text-sm text-brand-700 mt-1 line-clamp-2">
              {subject.description || 'No description provided.'}
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-3">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-semibold text-brand-700">
              {completedCount}/{totalCount} topics completed
            </span>
            <span
              className="text-xs font-bold tabular-nums"
              style={{ color: barColor }}
            >
              {pct}%
            </span>
          </div>
          <div
            className="w-full h-2.5 rounded-full overflow-hidden"
            style={{ backgroundColor: totalCount === 0 ? '#e9d5ff' : trackColor }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${pct}%`,
                backgroundColor: barColor,
                minWidth: pct > 0 ? '6px' : '0',
              }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-brand-100">
          <Badge color={subject.color} className="capitalize">{subject.color}</Badge>
          {totalCount === 0 && (
            <span className="text-xs text-brand-500 italic">No topics yet</span>
          )}
          {pct === 100 && totalCount > 0 && (
            <span className="text-xs font-semibold text-emerald-600">✅ Complete</span>
          )}
        </div>
      </AnimatedCard>

      {/* Edit / Delete hover buttons */}
      <div className="absolute top-4 right-4 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button 
          onClick={(e) => { e.stopPropagation(); onEdit && onEdit(subject); }}
          className="p-1.5 text-brand-600 hover:text-brand-700 hover:bg-brand-100 rounded-md transition-colors bg-brand-50/80 shadow-sm backdrop-blur"
          title="Edit Subject"
        >
          <Pencil className="w-4 h-4" />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete && onDelete(subject.id); }}
          className="p-1.5 text-brand-600 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors bg-brand-50/80 shadow-sm backdrop-blur"
          title="Delete Subject"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default SubjectCard;

