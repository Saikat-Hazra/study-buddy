import React, { useState, useRef, useEffect } from 'react';
import { Bell, UserCircle, Settings, Key, X, Check } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAI } from '../../hooks/useAI';
import { toast } from 'react-toastify';

const getPageTitle = (pathname) => {
  if (pathname.includes('/subjects'))  return 'Subject Management';
  if (pathname.includes('/tasks'))     return 'My Tasks';
  if (pathname.includes('/revision'))  return 'Revision Planner';
  if (pathname.includes('/dashboard')) return 'Dashboard';
  return 'StudyBuddy';
};

const Navbar = () => {
  const location = useLocation();
  const { apiKey, updateApiKey } = useAI();

  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState('');
  const popoverRef = useRef(null);

  // Sync tempKey when opening
  useEffect(() => {
    if (showSettings) setTempKey(apiKey);
  }, [showSettings, apiKey]);

  // Close popover on outside click
  useEffect(() => {
    const handler = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setShowSettings(false);
      }
    };
    if (showSettings) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showSettings]);

  const handleSave = () => {
    updateApiKey(tempKey.trim());
    toast.success('✅ API key saved!');
    setShowSettings(false);
  };

  const handleClear = () => {
    setTempKey('');
    updateApiKey('');
    toast.info('API key cleared.');
    setShowSettings(false);
  };

  return (
    <div className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-x-3 border-b border-brand-400 bg-brand-300/80 backdrop-blur-md px-3 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 transition-all">
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex flex-1 items-center">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold leading-7 text-brand-950 tracking-tight truncate">
            {getPageTitle(location.pathname)}
          </h1>
        </div>

        <div className="flex items-center gap-x-3 lg:gap-x-4">
          {/* Notification bell */}
          <button type="button" className="p-2 text-brand-700 hover:text-brand-600 transition-colors">
            <span className="sr-only">View notifications</span>
            <Bell className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* ⚙️ API Key settings */}
          <div className="relative" ref={popoverRef}>
            <button
              id="ai-settings-btn"
              onClick={() => setShowSettings(v => !v)}
              title="Configure AI API key"
              className={`p-2 rounded-xl transition-all ${
                showSettings
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-brand-700 hover:text-brand-900 hover:bg-brand-400/30'
              } ${apiKey ? 'ring-2 ring-emerald-400 ring-offset-1' : ''}`}
            >
              <Settings className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Popover */}
            {showSettings && (
              <div
                className="absolute right-0 top-12 w-[calc(100vw-1.5rem)] max-w-sm bg-white border border-brand-200 rounded-2xl shadow-2xl p-5 z-50"
                style={{ animation: 'ai-slide-in 0.2s cubic-bezier(0.22,1,0.36,1)' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Key className="w-4 h-4 text-brand-600" />
                    <span className="font-bold text-brand-900 text-sm">AI Settings</span>
                  </div>
                  <button onClick={() => setShowSettings(false)} className="p-1 rounded-lg text-brand-400 hover:text-brand-700 hover:bg-brand-100 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <input
                  id="api-key-input"
                  type="password"
                  value={tempKey}
                  onChange={e => setTempKey(e.target.value)}
                  placeholder="sk-or-v1-..."
                  className="w-full text-sm rounded-xl border border-brand-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all mb-3"
                  onKeyDown={e => e.key === 'Enter' && handleSave()}
                />

                <div className="flex gap-2">
                  {apiKey && (
                    <button
                      onClick={handleClear}
                      className="flex-1 text-xs py-2 px-3 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors font-medium"
                    >
                      Clear Key
                    </button>
                  )}
                  <button
                    onClick={handleSave}
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 px-3 rounded-xl bg-brand-600 text-white hover:bg-brand-700 transition-colors font-semibold shadow-sm"
                  >
                    <Check className="w-3.5 h-3.5" /> Save Key
                  </button>
                </div>

                {apiKey && (
                  <p className="mt-3 text-xs text-emerald-600 flex items-center gap-1">
                    <Check className="w-3 h-3" /> API key is configured
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-brand-400" aria-hidden="true" />

          {/* User avatar */}
          <div className="flex items-center p-1 cursor-pointer hover:bg-brand-400/40 rounded-full transition-colors">
            <span className="sr-only">Open user menu</span>
            <UserCircle className="h-8 w-8 text-brand-600" aria-hidden="true" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ai-slide-in {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1);    }
        }
      `}</style>
    </div>
  );
};

export default Navbar;
