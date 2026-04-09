import React from 'react';

export const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-background">
      {/* Neobrutalist geometric shapes - no blur, sharp edges */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-primary border-4 border-black rotate-12" 
        style={{ boxShadow: '8px 8px 0px 0px #000000' }} />
      
      <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-secondary border-4 border-black" 
        style={{ boxShadow: '10px 10px 0px 0px #000000' }} />
      
      <div className="absolute top-1/3 left-10 w-24 h-24 bg-accent border-4 border-black -rotate-6" 
        style={{ boxShadow: '6px 6px 0px 0px #000000' }} />
      
      <div className="absolute bottom-1/4 right-1/4 w-36 h-36 bg-pink-500 border-4 border-black rotate-45" 
        style={{ boxShadow: '8px 8px 0px 0px #000000', clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
      
      <div className="absolute top-1/2 right-20 w-28 h-28 border-4 border-black rotate-12" 
        style={{ 
          background: 'repeating-linear-gradient(45deg, hsl(16 100% 50%), hsl(16 100% 50%) 10px, transparent 10px, transparent 20px)',
          boxShadow: '6px 6px 0px 0px #000000'
        }} />
    </div>
  );
};

export default BackgroundEffects;