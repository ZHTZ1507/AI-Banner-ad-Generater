
import React from 'react';
import { LogoIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 md:mb-12">
      <div className="flex justify-center items-center gap-4 mb-4">
         <LogoIcon />
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          AI Banner Ad Generator
        </h1>
      </div>
      <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
        Instantly create a full suite of professional, high-quality banner ads. Just provide a product description and URL to get started.
      </p>
    </header>
  );
};
