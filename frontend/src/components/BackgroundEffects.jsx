import React from 'react';

export const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-background">
      {/* Neobrutalist geometric shapes - positioned to avoid text */}
      
      {/* Top right corner */}
      <div className="absolute top-4 right-4 w-24 h-24 bg-primary/30 border-4 border-black rotate-12" 
        style={{ boxShadow: '6px 6px 0px 0px #000000' }} />
      
      {/* Bottom left corner */}
      <div className="absolute bottom-4 left-4 w-32 h-32 rounded-full bg-secondary/20 border-4 border-black" 
        style={{ boxShadow: '8px 8px 0px 0px #000000' }} />
      
      {/* Top left - small */}
      <div className="absolute top-20 left-20 w-16 h-16 bg-accent/25 border-4 border-black -rotate-6" 
        style={{ boxShadow: '4px 4px 0px 0px #000000' }} />
      
      {/* Bottom right corner */}
      <div className="absolute bottom-20 right-20 w-28 h-28 bg-pink-500/20 border-4 border-black rotate-45" 
        style={{ boxShadow: '6px 6px 0px 0px #000000', clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
      
      {/* Middle right - striped pattern */}
      <div className="absolute top-1/2 right-4 w-20 h-20 border-4 border-black rotate-12 opacity-30" 
        style={{ 
          background: 'repeating-linear-gradient(45deg, hsl(16 100% 50% / 0.3), hsl(16 100% 50% / 0.3) 8px, transparent 8px, transparent 16px)',
          boxShadow: '4px 4px 0px 0px #000000'
        }} />
    </div>
  );
};

export default BackgroundEffects;