import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, RotateCcw, Loader2, BookOpen, CreditCard } from 'lucide-react';

/* ─── Flashcard flip card ────────────────────────────────────────────── */
const FlipCard = ({ card, index, total }) => {
  const [flipped, setFlipped] = useState(false);

  // reset flip when card changes
  useEffect(() => setFlipped(false), [index]);

  return (
    <div className="flex flex-col items-center w-full">
      <p className="text-xs text-brand-400 mb-3 tracking-widest uppercase font-semibold">
        Card {index + 1} / {total}
      </p>

      {/* Flip container */}
      <div
        className="relative w-full cursor-pointer h-44 sm:h-[200px]"
        style={{ perspective: '1200px' }}
        onClick={() => setFlipped(f => !f)}
        title="Click to flip"
      >
        <div
          className="absolute inset-0 transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front (Question) */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-indigo-50 p-6 text-center shadow-md"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-3">Question</span>
            <p className="text-brand-900 font-semibold text-base leading-relaxed">{card.question}</p>
            <span className="mt-4 text-xs text-brand-400 italic">tap to reveal answer</span>
          </div>

          {/* Back (Answer) */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 text-center shadow-md"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-3">Answer</span>
            <p className="text-emerald-900 font-semibold text-base leading-relaxed">{card.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Main modal ─────────────────────────────────────────────────────── */
const AIResultModal = ({ isOpen, onClose, type, name, loading, result, error }) => {
  const [cardIndex, setCardIndex] = useState(0);

  // Reset card index when flashcards change
  useEffect(() => setCardIndex(0), [result]);

  // Close on Escape
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  const isFlashcards = type === 'flashcards';
  const cards = isFlashcards && Array.isArray(result) ? result : [];
  const summary = !isFlashcards && typeof result === 'string' ? result : '';
  const hasContent = isFlashcards ? cards.length > 0 : summary.trim().length > 0;

  const goNext = () => setCardIndex(i => Math.min(i + 1, cards.length - 1));
  const goPrev = () => setCardIndex(i => Math.max(i - 1, 0));

  const modal = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      style={{ background: 'rgba(15, 10, 40, 0.75)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        style={{
          animation: 'ai-slide-in 0.28s cubic-bezier(0.22,1,0.36,1)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-brand-100 bg-gradient-to-r from-brand-50 to-indigo-50">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-600 text-white shadow-sm">
              {isFlashcards
                ? <CreditCard className="w-5 h-5" />
                : <BookOpen className="w-5 h-5" />
              }
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-400">
                {isFlashcards ? 'Flashcards' : 'AI Summary'}
              </p>
              <p className="text-sm font-bold text-brand-900 truncate max-w-[52vw] sm:max-w-[260px]" title={name}>{name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-brand-400 hover:text-brand-700 hover:bg-brand-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-4 sm:px-6 py-5 sm:py-6 min-h-[240px] flex-1 overflow-y-auto flex flex-col items-center justify-center">
          {loading ? (
            <div className="flex flex-col items-center gap-3 text-brand-400">
              <Loader2 className="w-9 h-9 animate-spin text-brand-600" />
              <p className="text-sm font-medium">
                {isFlashcards ? 'Generating flashcards…' : 'Generating summary…'}
              </p>
            </div>
          ) : error ? (
            <div className="w-full text-center space-y-2">
              <p className="text-rose-600 text-sm font-semibold">Couldn’t generate {isFlashcards ? 'flashcards' : 'a summary'}.</p>
              <p className="text-brand-500 text-sm break-words">{error}</p>
              <p className="text-brand-400 text-xs italic">
                Tip: verify your OpenRouter API key and that your model request isn’t being blocked by network/CORS.
              </p>
            </div>
          ) : !hasContent ? (
            <p className="text-brand-400 text-sm italic">No content returned yet.</p>
          ) : isFlashcards ? (
            /* ── Flashcard viewer ── */
            <div className="w-full">
              <FlipCard card={cards[cardIndex]} index={cardIndex} total={cards.length} />
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  disabled={cardIndex === 0}
                  onClick={goPrev}
                  className="p-2 rounded-xl border border-brand-200 text-brand-600 hover:bg-brand-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCardIndex(0)}
                  className="p-2 rounded-xl border border-brand-200 text-brand-600 hover:bg-brand-50 transition-all"
                  title="Restart"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  disabled={cardIndex === cards.length - 1}
                  onClick={goNext}
                  className="p-2 rounded-xl border border-brand-200 text-brand-600 hover:bg-brand-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            /* ── Summary viewer ── */
            <div className="w-full pr-1 space-y-3 text-sm text-brand-800 leading-relaxed">
              {summary.split('\n').filter(l => l.trim()).map((line, i) => {
                const isHeading = /^#{1,3}\s/.test(line) || /^\*\*.*\*\*$/.test(line.trim());
                const clean = line.replace(/^#{1,3}\s/, '').replace(/\*\*/g, '');
                return isHeading
                  ? <p key={i} className="font-bold text-brand-900 mt-2">{clean}</p>
                  : <p key={i}>{clean}</p>;
              })}
            </div>
          )}
        </div>

        {/* Footer label */}
        {!loading && result && (
          <div className="px-4 sm:px-6 pb-4 flex justify-end">
            <span className="text-[11px] text-brand-300 italic">Powered by GPT-4o via OpenRouter</span>
          </div>
        )}
      </div>

      {/* Keyframe injection */}
      <style>{`
        @keyframes ai-slide-in {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1);    }
        }
      `}</style>
    </div>
  );

  return createPortal(modal, document.body);
};

export default AIResultModal;
