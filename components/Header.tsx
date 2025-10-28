import React from 'react';
import ToolIcon from './icons/ToolIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm p-4 border-b border-gray-700 sticky top-0 z-20">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ToolIcon className="w-8 h-8 text-indigo-400" />
          <h1 className="text-2xl font-bold text-white tracking-tight">מנהל צוות תחזוקה</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;