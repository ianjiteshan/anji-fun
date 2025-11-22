import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function AnjiLogo() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const faceRef = useRef<SVGSVGElement>(null);
  const leftPupilRef = useRef<SVGCircleElement>(null);
  const rightPupilRef = useRef<SVGCircleElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        setMousePos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  useEffect(() => {
    const updatePupils = () => {
      if (!faceRef.current || !leftPupilRef.current || !rightPupilRef.current) return;

      const faceRect = faceRef.current.getBoundingClientRect();
      const faceCenterX = faceRect.left + faceRect.width / 2;
      const faceCenterY = faceRect.top + faceRect.height / 2;

      // Calculate angle from face center to cursor
      const dx = mousePos.x - faceCenterX;
      const dy = mousePos.y - faceCenterY;
      const angle = Math.atan2(dy, dx);

      // Eye parameters (in SVG coordinates)
      const eyeRadius = 6;
      const pupilRadius = 2.5;
      const maxPupilDistance = eyeRadius - pupilRadius - 0.5;

      // Eye positions in SVG viewBox
      const leftEyeX = 35;
      const leftEyeY = 30;
      const rightEyeX = 65;
      const rightEyeY = 30;

      // Calculate pupil positions
      const leftPupilX = leftEyeX + Math.cos(angle) * maxPupilDistance;
      const leftPupilY = leftEyeY + Math.sin(angle) * maxPupilDistance;

      const rightPupilX = rightEyeX + Math.cos(angle) * maxPupilDistance;
      const rightPupilY = rightEyeY + Math.sin(angle) * maxPupilDistance;

      // Update pupil positions
      if (leftPupilRef.current) {
        leftPupilRef.current.setAttribute('cx', leftPupilX.toString());
        leftPupilRef.current.setAttribute('cy', leftPupilY.toString());
      }

      if (rightPupilRef.current) {
        rightPupilRef.current.setAttribute('cx', rightPupilX.toString());
        rightPupilRef.current.setAttribute('cy', rightPupilY.toString());
      }
    };

    animationFrameRef.current = requestAnimationFrame(updatePupils);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mousePos]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-2"
    >
      {/* Animated Face SVG */}
      <svg
        ref={faceRef}
        width="60"
        height="60"
        viewBox="0 0 100 100"
        className="drop-shadow-lg flex-shrink-0"
        style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))' }}
      >
        {/* Face background */}
        <circle cx="50" cy="50" r="48" fill="#D4A574" stroke="#000" strokeWidth="2.5" />

        {/* Left eye white */}
        <circle cx="35" cy="30" r="10" fill="#FFF" stroke="#000" strokeWidth="1.5" />

        {/* Right eye white */}
        <circle cx="65" cy="30" r="10" fill="#FFF" stroke="#000" strokeWidth="1.5" />

        {/* Left pupil */}
        <circle
          ref={leftPupilRef}
          cx="35"
          cy="30"
          r="5"
          fill="#000"
          style={{ 
            transition: 'none',
            filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))'
          }}
        />

        {/* Right pupil */}
        <circle
          ref={rightPupilRef}
          cx="65"
          cy="30"
          r="5"
          fill="#000"
          style={{ 
            transition: 'none',
            filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))'
          }}
        />

        {/* Left eye shine */}
        <circle cx="32" cy="27" r="2.5" fill="#FFF" opacity="0.7" />

        {/* Right eye shine */}
        <circle cx="62" cy="27" r="2.5" fill="#FFF" opacity="0.7" />

        {/* Nose */}
        <path d="M 50 40 L 48 50 L 52 50 Z" fill="#000" stroke="#000" strokeWidth="1" />

        {/* Mouth - O shape */}
        <ellipse cx="50" cy="65" rx="10" ry="12" fill="#D84C4C" stroke="#000" strokeWidth="2" />

        {/* Mouth highlight */}
        <ellipse cx="48" cy="62" rx="3" ry="4" fill="#FF6B6B" opacity="0.6" />

        {/* Left eyebrow */}
        <path
          d="M 25 18 Q 35 12 45 16"
          stroke="#000"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right eyebrow */}
        <path
          d="M 55 16 Q 65 12 75 18"
          stroke="#000"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Blush left */}
        <circle cx="20" cy="50" r="6" fill="#FFB3BA" opacity="0.5" />

        {/* Blush right */}
        <circle cx="80" cy="50" r="6" fill="#FFB3BA" opacity="0.5" />
      </svg>

      {/* Text Logo */}
      <div className="flex flex-col">
        <h1 className="text-3xl md:text-4xl font-black text-slate-800 leading-none">
          Anji.fun
        </h1>
        <p className="text-xs md:text-sm text-slate-600 font-medium">
          Interactive games & toys
        </p>
      </div>
    </motion.div>
  );
}
