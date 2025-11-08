
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
      <h3 className="text-xl font-semibold text-gray-300">Generating Your Creatives...</h3>
      <p className="text-gray-500 max-w-sm">
        The AI is crafting a unique image for your campaign. This might take a moment.
      </p>
    </div>
  );
};
