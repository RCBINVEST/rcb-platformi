
import React from 'react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ size = 'medium', light = false }) => {
  const dimensions = {
    small: 'w-10 h-10',
    medium: 'w-24 h-24',
    large: 'w-48 h-48'
  };

  const primaryColor = light ? '#ffffff' : '#4f46e5'; // Indigo
  const accentColor = light ? '#e0e7ff' : '#dc2626'; // Red

  return (
    <div className={`relative ${dimensions[size]} flex flex-col items-center justify-center transition-transform hover:scale-105 duration-500`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
        {/* Shield Base */}
        <path d="M100 20L40 45V100C40 145 100 180 100 180C100 180 160 145 160 100V45L100 20Z" 
          fill="url(#shield_grad)" stroke={light ? "white" : "#4f46e5"} strokeWidth="2" />
        
        {/* Crystal Facets Overlay */}
        <path d="M100 20L160 45L100 100L40 45L100 20Z" fill="white" fillOpacity="0.1" />
        <path d="M100 180V100L160 45C160 70 160 100 160 100C160 145 100 180 100 180Z" fill="black" fillOpacity="0.05" />
        
        {/* RCB Text Typography */}
        <text x="50%" y="62%" dominantBaseline="middle" textAnchor="middle" 
          className="font-black italic" 
          style={{ fontSize: '48px', fill: light ? 'white' : 'white', filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.3))' }}>
          RCB
        </text>

        <defs>
          <linearGradient id="shield_grad" x1="40" y1="20" x2="160" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor={light ? "#818cf8" : "#4338ca"} />
            <stop offset="1" stopColor={light ? "#4338ca" : "#dc2626"} />
          </linearGradient>
        </defs>
      </svg>
      
      {size === 'large' && (
        <div className={`mt-4 flex flex-col items-center ${light ? 'text-white' : 'text-gray-900'}`}>
          <span className="text-3xl font-black italic tracking-tighter uppercase">
            RCB <span className="text-indigo-600">Invest</span>
          </span>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-600 to-red-600 rounded-full mt-1"></div>
        </div>
      )}
    </div>
  );
};

export default Logo;
