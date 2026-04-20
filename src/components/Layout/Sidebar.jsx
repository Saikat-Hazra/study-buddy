import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, CheckSquare, RefreshCw } from 'lucide-react';
import { classNames } from '../../utils/helpers';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Subjects',  href: '/subjects',  icon: BookOpen },
  { name: 'Tasks',     href: '/tasks',     icon: CheckSquare },
  { name: 'Revision',  href: '/revision',  icon: RefreshCw },
];

const Sidebar = () => {
  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-brand-950 border-r border-brand-900 h-full text-brand-200">
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-brand-900">
          <BookOpen className="h-8 w-8 text-brand-300 mr-2" />
          <span className="text-xl font-bold text-white tracking-wide">StudyBuddy</span>
        </div>
        <div className="flex flex-col grow overflow-y-auto px-4 py-6">
          <nav className="flex-1 space-y-1.5">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  classNames(
                    isActive
                      ? 'bg-brand-600 text-white shadow-md'
                      : 'text-brand-300 hover:bg-brand-900 hover:text-white',
                    'group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200'
                  )
                }
              >
                <item.icon className="mr-3 h-5 w-5 shrink-0" aria-hidden="true" />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-20 border-t border-brand-200 bg-white/90 backdrop-blur-md">
        <nav className="grid grid-cols-4 px-2 py-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                classNames(
                  isActive ? 'text-brand-700' : 'text-brand-500 hover:text-brand-700',
                  'flex flex-col items-center justify-center gap-1 rounded-xl py-2 transition-colors'
                )
              }
            >
              <item.icon className="h-5 w-5" aria-hidden="true" />
              <span className="text-[11px] font-semibold">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
