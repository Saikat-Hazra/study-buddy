import React from 'react';
import { classNames } from '../../utils/helpers';

const tabs = ['All Tasks', 'Pending', 'Completed', 'Overdue', 'Revision'];

const TaskTabs = ({ currentTab, onTabChange }) => {
  return (
    <div className="border-b border-brand-300 mb-6">
      <nav className="-mb-px flex space-x-8 overflow-x-auto hide-scrollbar" aria-label="Tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={classNames(
              tab === currentTab
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-brand-800 hover:border-brand-400 hover:text-brand-950',
              'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium transition-colors focus:outline-none'
            )}
            aria-current={tab === currentTab ? 'page' : undefined}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default TaskTabs;
