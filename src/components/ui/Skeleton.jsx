import React from 'react';

const Skeleton = () => {
  return (
    <div className="flex items-start space-x-3">
      <div className="flex-shrink-0 w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse"></div>

      <div className="flex-1 max-w-2xl">
        <div className="inline-block bg-gray-200 dark:bg-gray-700 rounded-2xl px-4 py-3">
          <div className="space-y-2">
            <div className="w-48 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse"></div>
            <div className="w-32 h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse"></div>
          </div>
        </div>
        <div className="w-16 h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mt-2"></div>
      </div>
    </div>
  );
};

export default Skeleton;
