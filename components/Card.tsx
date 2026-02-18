
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  icon?: React.ElementType;
}

const Card: React.FC<CardProps> = ({ children, className = '', title, icon: Icon }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}>
      {title && (
        <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center space-x-3">
          {Icon && <Icon className="h-6 w-6 text-indigo-500" />}
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export const CardHighlight: React.FC<{children: React.ReactNode, className?: string}> = ({ children, className }) => {
    return (
        <div className={`bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-indigo-800 ${className}`}>
            {children}
        </div>
    )
}

export default Card;