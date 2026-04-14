import React from 'react';

export const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-background">
      {/* Spider web patterns in corners */}
      
      {/* Top left web */}
      <svg className="absolute top-0 left-0 w-64 h-64 opacity-20" viewBox="0 0 200 200">
        <line x1="0" y1="0" x2="100" y2="100" stroke="black" strokeWidth="2"/>
        <line x1="100" y1="0" x2="100" y2="100" stroke="black" strokeWidth="2"/>
        <line x1="200" y1="0" x2="100" y2="100" stroke="black" strokeWidth="2"/>
        <line x1="0" y1="100" x2="100" y2="100" stroke="black" strokeWidth="2"/>
        <line x1="200" y1="100" x2="100" y2="100" stroke="black" strokeWidth="2"/>
        <path d="M 20,40 Q 60,60 100,60 T 180,40" fill="none" stroke="black" strokeWidth="1.5"/>
        <path d="M 40,20 Q 70,50 100,50 T 160,20" fill="none" stroke="black" strokeWidth="1.5"/>
        <path d="M 10,70 Q 55,80 100,80 T 190,70" fill="none" stroke="black" strokeWidth="1.5"/>
      </svg>
      
      {/* Top right web */}
      <svg className="absolute top-0 right-0 w-64 h-64 opacity-20 transform scale-x-[-1]" viewBox="0 0 200 200">
        <line x1="0" y1="0" x2="100" y2="100" stroke="black" strokeWidth="2"/>
        <line x1="100" y1="0" x2="100" y2="100" stroke="black" strokeWidth="2"/>
        <line x1="200" y1="0" x2="100" y2="100" stroke="black" strokeWidth="2"/>
        <path d="M 20,40 Q 60,60 100,60 T 180,40" fill="none" stroke="black" strokeWidth="1.5"/>
        <path d="M 40,20 Q 70,50 100,50 T 160,20" fill="none" stroke="black" strokeWidth="1.5"/>
      </svg>
      
      {/* Bottom corners - small geometric shapes */}
      <div className="absolute bottom-4 left-4 w-20 h-20 bg-primary/20 border-4 border-black rotate-12" 
        style={{ boxShadow: '4px 4px 0px 0px #000000' }} />
      
      <div className="absolute bottom-4 right-4 w-20 h-20 bg-secondary/20 border-4 border-black -rotate-12" 
        style={{ boxShadow: '4px 4px 0px 0px #000000' }} />
      
      {/* Subtle web pattern overlay */}
      <div className="absolute top-1/4 right-10 w-32 h-32 opacity-10">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="5" fill="black"/>
          <line x1="50" y1="50" x2="50" y2="0" stroke="black" strokeWidth="1"/>
          <line x1="50" y1="50" x2="100" y2="20" stroke="black" strokeWidth="1"/>
          <line x1="50" y1="50" x2="100" y2="80" stroke="black" strokeWidth="1"/>
          <line x1="50" y1="50" x2="50" y2="100" stroke="black" strokeWidth="1"/>
          <line x1="50" y1="50" x2="0" y2="80" stroke="black" strokeWidth="1"/>
          <line x1="50" y1="50" x2="0" y2="20" stroke="black" strokeWidth="1"/>
          <circle cx="50" cy="50" r="15" fill="none" stroke="black" strokeWidth="1"/>
          <circle cx="50" cy="50" r="25" fill="none" stroke="black" strokeWidth="1"/>
          <circle cx="50" cy="50" r="35" fill="none" stroke="black" strokeWidth="1"/>
        </svg>
      </div>
    </div>
  );
};

export default BackgroundEffects;