
import React from 'react';
import type { Tab } from '../types';

interface TabsProps {
  tabs: Tab[];
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  icons: { [key: string]: React.ElementType };
}

const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, setActiveTab, icons }) => {
  return (
    <div className="border-b border-gray-200 bg-gray-50/50">
      <nav className="-mb-px flex space-x-1 sm:space-x-4 overflow-x-auto px-4 sm:px-6" aria-label="Tabs">
        {tabs.map((tab) => {
          const Icon = icons[tab.label];
          const isActive = activeTab.id === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab)}
              className={`${
                isActive
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
              whitespace-nowrap py-4 px-1 sm:px-2 border-b-2 font-medium text-sm sm:text-base flex items-center space-x-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-t-md`}
              aria-current={isActive ? 'page' : undefined}
            >
              {Icon && <Icon className="h-5 w-5" />}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Tabs;