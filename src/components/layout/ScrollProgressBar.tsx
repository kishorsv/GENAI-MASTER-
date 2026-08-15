import React, { useEffect, useState } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-[#EEE9DF] pointer-events-none">
      <div
        className="h-full bg-[#111111] transition-all duration-75 ease-out relative"
        style={{ width: `${scrollProgress}%` }}
      >
        <div className="absolute right-0 top-0 bottom-0 w-3 bg-[#B8860B] shadow-[0_0_8px_rgba(184,134,11,0.8)]" />
      </div>
    </div>
  );
};
