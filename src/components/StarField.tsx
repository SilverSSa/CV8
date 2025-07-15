import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
  prevX: number;
  prevY: number;
  opacity: number;
  trailOpacity: number;
}

const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initStars = () => {
      starsRef.current = [];
      for (let i = 0; i < 120; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width - canvas.width / 2,
          y: Math.random() * canvas.height - canvas.height / 2,
          z: Math.random() * 1000,
          prevX: 0,
          prevY: 0,
          opacity: 1,
          trailOpacity: 1,
        });
      }
    };

    const updateStars = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      starsRef.current.forEach((star) => {
        star.z -= 1.2;

        if (star.z <= 0) {
          star.x = Math.random() * canvas.width - centerX;
          star.y = Math.random() * canvas.height - centerY;
          star.z = 1000;
          star.opacity = 1;
          star.trailOpacity = 1;
        }

        // Calculate current position
        const currentX = star.x / star.z * 100 + centerX;
        const currentY = star.y / star.z * 100 + centerY;

        // Update previous position for trail
        star.prevX = currentX;
        star.prevY = currentY;

        // Fade out opacity as star gets closer
        star.opacity = Math.max(0, (star.z / 1000) * 0.8);
        star.trailOpacity = Math.max(0, (star.z / 1000) * 0.3);
      });
    };

    const drawStars = () => {
      // Clear canvas with subtle fade effect
      ctx.fillStyle = 'rgba(26, 26, 46, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      starsRef.current.forEach((star) => {
        const x = star.x / star.z * 100 + canvas.width / 2;
        const y = star.y / star.z * 100 + canvas.height / 2;
        const size = Math.max(0.5, (1 - star.z / 1000) * 1.2);

        // Draw star point
        if (star.opacity > 0) {
          ctx.globalAlpha = star.opacity;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw trail with fading effect
        if (star.trailOpacity > 0 && star.z < 800) {
          const trailLength = Math.min(20, (1 - star.z / 1000) * 30);
          const trailX = x + (star.x / star.z * trailLength);
          const trailY = y + (star.y / star.z * trailLength);

          ctx.globalAlpha = star.trailOpacity;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = size * 0.3;
          ctx.beginPath();
          ctx.moveTo(trailX, trailY);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
      });

      ctx.globalAlpha = 1;
    };

    const animate = () => {
      updateStars();
      drawStars();
      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initStars();
    animate();

    const handleResize = () => {
      resizeCanvas();
      initStars();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
    />
  );
};

export default StarField;