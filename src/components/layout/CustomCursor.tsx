import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState<string>('');
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isTouchOrReducedMotion, setIsTouchOrReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    // Detect touch device or prefers-reduced-motion
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) {
      setIsTouchOrReducedMotion(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('[data-cursor-text], button, a, [role="button"], input, .cursor-pointer');
      
      if (interactiveEl) {
        setIsHovered(true);
        const customText = interactiveEl.getAttribute('data-cursor-text');
        setCursorText(customText || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Smooth trailing animation loop
    let animationFrameId: number;
    const animate = () => {
      setTrailPos((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.25,
        y: prev.y + (position.y - prev.y) * 0.25
      }));
      animationFrameId = requestAnimationFrame(animate);
    };
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [position.x, position.y]);

  if (isTouchOrReducedMotion || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer subtle ring / badge */}
      <div
        className="fixed top-0 left-0 transition-transform duration-75 ease-out flex items-center justify-center pointer-events-none"
        style={{
          transform: `translate3d(${trailPos.x}px, ${trailPos.y}px, 0) translate(-50%, -50%)`
        }}
      >
        <div
          className={`transition-all duration-200 flex items-center justify-center rounded-full border border-[#111111]/30 ${
            isHovered
              ? cursorText
                ? 'px-2.5 py-1 bg-[#111111] text-[#F4F0E8] shadow-md border-[#111111]'
                : 'w-8 h-8 bg-[#111111]/10 backdrop-blur-[1px] scale-125'
              : 'w-4 h-4 bg-[#111111]/5'
          }`}
        >
          {cursorText && (
            <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-[#F4F0E8] whitespace-nowrap">
              {cursorText}
            </span>
          )}
        </div>
      </div>

      {/* Center precise black dot */}
      <div
        className="fixed top-0 left-0 pointer-events-none w-1.5 h-1.5 bg-[#111111] rounded-full transition-transform duration-0"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${isHovered && !cursorText ? 1.5 : 1})`
        }}
      />
    </div>
  );
};
