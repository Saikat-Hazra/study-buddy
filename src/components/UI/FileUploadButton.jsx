import React, { useRef, useState } from 'react';
import { Paperclip, X, FileText, Loader2, AlertCircle } from 'lucide-react';
import { parseFile, formatFileSize } from '../../utils/fileParser';

/**
 * A styled "Attach File" button that reads .txt / .md / .pdf / .docx files
 * and returns the extracted text via the onExtracted(text) callback.
 *
 * Props:
 *   onExtracted(text)  — called with the extracted string
 *   onClear()          — called when the user removes the attached file
 */
const FileUploadButton = ({ onExtracted, onClear }) => {
  const inputRef = useRef(null);
  const [attached, setAttached] = useState(null);   // { name, size }
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setLoading(true);
    setAttached(null);

    try {
      const text = await parseFile(file);

      if (!text || text.trim().length === 0) {
        throw new Error('The file appears to be empty or could not be parsed.');
      }

      setAttached({ name: file.name, size: file.size });
      onExtracted(text);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      // Reset input so the same file can be re-selected if needed
      e.target.value = '';
    }
  };

  const handleClear = () => {
    setAttached(null);
    setError('');
    if (onClear) onClear();
  };

  return (
    <div className="mt-3">
      {/* Hidden native file input */}
      <input
        ref={inputRef}
        type="file"
        accept=".txt,.md,.pdf,.docx"
        className="hidden"
        onChange={handleFileChange}
      />

      {attached ? (
        /* ── Attached file pill ── */
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-indigo-200 bg-indigo-50 text-sm">
          <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
          <span className="font-medium text-indigo-800 truncate flex-1" title={attached.name}>
            {attached.name}
          </span>
          <span className="text-indigo-400 text-xs shrink-0">{formatFileSize(attached.size)}</span>
          <button
            type="button"
            onClick={handleClear}
            title="Remove file"
            className="ml-1 p-0.5 rounded-full text-indigo-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        /* ── Upload button ── */
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-brand-300 text-sm font-medium text-brand-600 hover:border-indigo-400 hover:text-indigo-700 hover:bg-indigo-50 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
        >
          {loading
            ? <Loader2 className="w-4 h-4 animate-spin" />
            : <Paperclip className="w-4 h-4" />
          }
          {loading ? 'Reading file…' : 'Attach File'}
          {!loading && (
            <span className="text-xs text-brand-400 font-normal">
              .txt · .md · .pdf · .docx
            </span>
          )}
        </button>
      )}

      {/* Error message */}
      {error && (
        <div className="mt-2 flex items-start gap-1.5 text-xs text-rose-600">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default FileUploadButton;
