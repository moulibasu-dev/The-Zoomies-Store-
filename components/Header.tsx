
import React from 'react';
import { PawPrint } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <PawPrint className="h-8 w-8 text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
            <a href="https://www.thezoomiesstore.in/" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-700 transition-colors">
              The Zoomies Store
            </a>
          </h1>
        </div>
        <h2 className="hidden sm:block text-lg font-medium text-gray-500">
          Digital Marketing Proposal
        </h2>
      </div>
    </header>
  );
};

export default Header;