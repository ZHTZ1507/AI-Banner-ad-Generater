
import React from 'react';
import type { GeneratedBanner } from '../types';

interface BannerDisplayProps {
  banner: GeneratedBanner;
  description: string;
  url: string;
}

export const BannerDisplay: React.FC<BannerDisplayProps> = ({ banner, description, url }) => {
  const { name, width, height, imageUrl } = banner;

  const isTall = height > width * 1.5;
  const isWide = width > height * 3;

  const containerStyle = {
    width: `${width}px`,
    height: `${height}px`,
  };
  
  // Truncate description for smaller banners
  const shortDescription = description.length > 80 ? description.substring(0, 80) + '...' : description;

  const content = (
    <div className={`relative w-full h-full overflow-hidden flex items-center justify-center p-4 text-white bg-black`}>
      <img src={imageUrl} alt="Generated Ad Creative" className="absolute top-0 left-0 w-full h-full object-cover" />
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 backdrop-blur-[2px]"></div>
      <div className={`relative z-10 flex flex-col items-center justify-center text-center ${isTall ? 'p-6' : 'p-4'}`}>
        <p className={`font-semibold ${isWide ? 'text-lg' : isTall ? 'text-xl' : 'text-md'} leading-tight mb-3 text-shadow`}>{shortDescription}</p>
        <a 
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block bg-white text-black font-bold rounded-full transition-transform hover:scale-105 ${isWide ? 'px-6 py-2 text-sm' : isTall ? 'px-8 py-3 text-lg' : 'px-4 py-1 text-xs'}`}
        >
          Learn More
        </a>
      </div>
      <style>{`
        .text-shadow {
          text-shadow: 0 2px 4px rgba(0,0,0,0.7);
        }
      `}</style>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center gap-2 mx-auto">
      <div 
        style={containerStyle} 
        className="shadow-2xl shadow-indigo-900/20 rounded-lg overflow-hidden ring-1 ring-white/10"
      >
        {content}
      </div>
      <p className="text-sm text-gray-400 font-mono">{name} ({width}x{height})</p>
    </div>
  );
};
