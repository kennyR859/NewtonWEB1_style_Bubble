import React, { useEffect, useRef, useState } from 'react';

interface Orb {
  id: number;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  color: string;
  speed: number;
  floatOffset: number;
}

const COLORS = [
  'rgba(124, 58, 237, 0.6)',   // Violet
  'rgba(6, 182, 212, 0.6)',    // Cyan
  'rgba(167, 139, 250, 0.5)',  // Light violet
  'rgba(34, 211, 238, 0.5)',   // Light cyan
  'rgba(236, 72, 153, 0.4)',   // Rose
  'rgba(16, 185, 129, 0.4)',   // Emerald
];

export default function FloatingOrbs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [orbs, setOrbs] = useState<Orb[]>([]);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  // Initialize orbs
  useEffect(() => {
    const initialOrbs: Orb[] = [];
    const orbCount = 12;

    for (let i = 0; i < orbCount; i++) {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      initialOrbs.push({
        id: i,
        x,
        y,
        baseX: x,
        baseY: y,
        size: Math.random() * 60 + 30,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        speed: Math.random() * 0.5 + 0.5,
        floatOffset: Math.random() * Math.PI * 2,
      });
    }
    setOrbs(initialOrbs);
  }, []);

  // Handle mouse movement (track from window)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        // Check if mouse is within the container bounds
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          setMousePos({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          });
        } else {
          setMousePos({ x: -1000, y: -1000 });
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Animation loop
  useEffect(() => {
    const animate = () => {
      timeRef.current += 0.02;

      setOrbs(prevOrbs =>
        prevOrbs.map(orb => {
          // Floating animation
          const floatX = Math.sin(timeRef.current * orb.speed + orb.floatOffset) * 3;
          const floatY = Math.cos(timeRef.current * orb.speed * 0.8 + orb.floatOffset) * 3;

          // Calculate distance from mouse
          const dx = mousePos.x - orb.x;
          const dy = mousePos.y - orb.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Repulsion effect (orbs run away from cursor)
          const repulsionRadius = 25;
          const repulsionStrength = 15;

          let targetX = orb.baseX + floatX;
          let targetY = orb.baseY + floatY;

          if (distance < repulsionRadius && distance > 0) {
            const force = (repulsionRadius - distance) / repulsionRadius;
            const angle = Math.atan2(dy, dx);
            targetX -= Math.cos(angle) * force * repulsionStrength;
            targetY -= Math.sin(angle) * force * repulsionStrength;
          }

          // Smooth interpolation
          const lerp = 0.08;
          const newX = orb.x + (targetX - orb.x) * lerp;
          const newY = orb.y + (targetY - orb.y) * lerp;

          return {
            ...orb,
            x: newX,
            y: newY,
          };
        })
      );

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mousePos]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      style={{ zIndex: 0, pointerEvents: 'none' }}
    >
      {orbs.map(orb => (
        <div
          key={orb.id}
          className="absolute rounded-full transition-transform duration-75"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle at 30% 30%, ${orb.color}, transparent 70%)`,
            transform: 'translate(-50%, -50%)',
            filter: 'blur(2px)',
            boxShadow: `0 0 ${orb.size / 2}px ${orb.color}`,
          }}
        />
      ))}

      {/* Glowing cursor trail effect */}
      <div
        className="absolute rounded-full pointer-events-none transition-all duration-200"
        style={{
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          width: '100px',
          height: '100px',
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(10px)',
        }}
      />
    </div>
  );
}
