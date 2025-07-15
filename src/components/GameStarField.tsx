import React, { useEffect, useRef } from 'react';

interface GameIcon {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  icon: string;
  color: string;
  opacity: number;
}

const GameStarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconsRef = useRef<GameIcon[]>([]);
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

    const gameIcons = ['🎮', '🕹️', '👾', '🎯', '⚡', '🔥', '💎', '🌟', '🚀', '⭐', '🎲', '🎪', '🎨', '🔧', '⚙️', '💻', '🖥️', '📱'];
    const colors = [
      '#8B5CF6', // Purple
      '#EC4899', // Pink
      '#06B6D4', // Cyan
      '#F59E0B', // Yellow
      '#10B981', // Green
      '#EF4444', // Red
      '#3B82F6', // Blue
      '#F97316'  // Orange
    ];

    const initIcons = () => {
      iconsRef.current = [];
      for (let i = 0; i < 25; i++) {
        iconsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 20 + 15,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          icon: gameIcons[Math.floor(Math.random() * gameIcons.length)],
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: Math.random() * 0.3 + 0.1
        });
      }
    };

    const updateIcons = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      iconsRef.current.forEach((icon) => {
        // Calculate distance to center (black hole)
        const dx = centerX - icon.x;
        const dy = centerY - icon.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Black hole gravitational effect
        const blackHoleStrength = 0.0001;
        const gravityX = (dx / distance) * blackHoleStrength * (1000 / distance);
        const gravityY = (dy / distance) * blackHoleStrength * (1000 / distance);
        
        // Apply gravity if not too close to center
        if (distance > 100) {
          icon.vx += gravityX;
          icon.vy += gravityY;
        }
        
        // Update position
        icon.x += icon.vx;
        icon.y += icon.vy;
        icon.rotation += icon.rotationSpeed;

        // Reset if too close to black hole or out of bounds
        if (distance < 50 || icon.x < -50 || icon.x > canvas.width + 50 || icon.y < -50 || icon.y > canvas.height + 50) {
          // Respawn at edge
          const angle = Math.random() * Math.PI * 2;
          const spawnDistance = Math.max(canvas.width, canvas.height) * 0.7;
          icon.x = centerX + Math.cos(angle) * spawnDistance;
          icon.y = centerY + Math.sin(angle) * spawnDistance;
          icon.vx = (Math.random() - 0.5) * 0.5;
          icon.vy = (Math.random() - 0.5) * 0.5;
        }

        // Gentle opacity pulsing
        icon.opacity = 0.2 + Math.sin(Date.now() * 0.001 + icon.x * 0.01) * 0.1;
      });
    };

    const drawBlackHole = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const time = Date.now() * 0.001;
      
      // Create black hole gradient
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 150);
      gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
      gradient.addColorStop(0.3, 'rgba(75, 0, 130, 0.8)');
      gradient.addColorStop(0.6, 'rgba(139, 69, 19, 0.4)');
      gradient.addColorStop(0.8, 'rgba(255, 140, 0, 0.2)');
      gradient.addColorStop(1, 'rgba(255, 140, 0, 0)');
      
      // Draw black hole
      ctx.save();
      ctx.globalAlpha = 0.8;
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 150, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw swirling accretion disk
      ctx.globalAlpha = 0.3;
      for (let i = 0; i < 3; i++) {
        const radius = 80 + i * 30;
        const rotation = time * (0.5 + i * 0.2);
        
        ctx.strokeStyle = `hsl(${280 + i * 20}, 70%, ${50 + i * 10}%)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
          const spiralRadius = radius + Math.sin(angle * 3 + rotation) * 10;
          const x = centerX + Math.cos(angle + rotation) * spiralRadius;
          const y = centerY + Math.sin(angle + rotation) * spiralRadius;
          
          if (angle === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }
      
      ctx.restore();
    };

    const drawIcons = () => {
      // Create gaming-style background gradient
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 2
      );
      gradient.addColorStop(0, 'rgba(17, 24, 39, 0.95)');
      gradient.addColorStop(0.5, 'rgba(88, 28, 135, 0.1)');
      gradient.addColorStop(1, 'rgba(17, 24, 39, 1)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw the black hole
      drawBlackHole();

      // Draw floating gaming icons
      iconsRef.current.forEach((icon) => {
        ctx.save();
        ctx.globalAlpha = icon.opacity;
        
        // Move to icon position and rotate
        ctx.translate(icon.x, icon.y);
        ctx.rotate(icon.rotation);
        
        // Draw glow effect
        ctx.shadowColor = icon.color;
        ctx.shadowBlur = 15;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        // Draw the emoji icon
        ctx.font = `${icon.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = icon.color;
        ctx.fillText(icon.icon, 0, 0);
        
        ctx.restore();
      });

      // Add subtle grid pattern for gaming feel
      ctx.globalAlpha = 0.03;
      ctx.strokeStyle = '#8B5CF6';
      ctx.lineWidth = 1;
      
      const gridSize = 50;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
      
      ctx.globalAlpha = 1;
    };

    const animate = () => {
      updateIcons();
      drawIcons();
      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initIcons();
    animate();

    const handleResize = () => {
      resizeCanvas();
      initIcons();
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
    />
  );
};

export default GameStarField;