'use client';

import { useEffect, useRef, useState } from 'react';

export default function AnimeVideo() {
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const animationRef = useRef(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    const particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1,
        color: `hsl(${Math.random() * 360}, 70%, 60%)`
      });
    }

    const character = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      size: 80,
      eyeState: 0,
      mouthState: 0
    };

    function drawCharacter(frame) {
      const { x, y, size } = character;

      // Head
      ctx.fillStyle = '#FFD6A5';
      ctx.beginPath();
      ctx.arc(x, y, size / 2, 0, Math.PI * 2);
      ctx.fill();

      // Hair
      ctx.fillStyle = '#4A90E2';
      ctx.beginPath();
      ctx.arc(x - 15, y - 35, 30, 0, Math.PI * 2);
      ctx.arc(x, y - 40, 35, 0, Math.PI * 2);
      ctx.arc(x + 15, y - 35, 30, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      const eyeY = y - 10;
      const eyeBlink = Math.sin(frame * 0.05) > 0.95 ? 2 : 15;

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(x - 15, eyeY, 10, eyeBlink, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 15, eyeY, 10, eyeBlink, 0, 0, Math.PI * 2);
      ctx.fill();

      if (eyeBlink > 5) {
        ctx.fillStyle = '#2C3E50';
        ctx.beginPath();
        ctx.arc(x - 15, eyeY, 5, 0, Math.PI * 2);
        ctx.arc(x + 15, eyeY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Sparkle
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x - 13, eyeY - 2, 2, 0, Math.PI * 2);
        ctx.arc(x + 17, eyeY - 2, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mouth
      ctx.strokeStyle = '#FF6B9D';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const mouthY = y + 15;
      const smile = Math.sin(frame * 0.03) * 5;
      ctx.moveTo(x - 10, mouthY);
      ctx.quadraticCurveTo(x, mouthY + 5 + smile, x + 10, mouthY);
      ctx.stroke();

      // Body
      ctx.fillStyle = '#FF6B9D';
      ctx.beginPath();
      ctx.moveTo(x, y + size / 2);
      ctx.lineTo(x - 30, y + size / 2 + 60);
      ctx.lineTo(x - 20, y + size / 2 + 60);
      ctx.lineTo(x, y + size / 2 + 10);
      ctx.lineTo(x + 20, y + size / 2 + 60);
      ctx.lineTo(x + 30, y + size / 2 + 60);
      ctx.closePath();
      ctx.fill();

      // Arms
      ctx.strokeStyle = '#FFD6A5';
      ctx.lineWidth = 8;
      ctx.beginPath();
      const armSwing = Math.sin(frame * 0.08) * 20;
      ctx.moveTo(x - 30, y + size / 2 + 20);
      ctx.lineTo(x - 50, y + size / 2 + 40 + armSwing);
      ctx.moveTo(x + 30, y + size / 2 + 20);
      ctx.lineTo(x + 50, y + size / 2 + 40 - armSwing);
      ctx.stroke();
    }

    function drawParticles() {
      particles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });
    }

    function drawBackground(frame) {
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      const hue = (frame * 0.5) % 360;
      gradient.addColorStop(0, `hsl(${hue}, 60%, 80%)`);
      gradient.addColorStop(1, `hsl(${(hue + 60) % 360}, 60%, 60%)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    function drawText(frame) {
      const text = "✨ ANIME MAGIC ✨";
      const scale = 1 + Math.sin(frame * 0.05) * 0.1;

      ctx.save();
      ctx.translate(canvas.width / 2, 50);
      ctx.scale(scale, scale);
      ctx.font = 'bold 36px Arial';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#FF1493';
      ctx.lineWidth = 4;
      ctx.strokeText(text, 0, 0);
      ctx.fillText(text, 0, 0);
      ctx.restore();
    }

    function animate() {
      if (!isPlaying) return;

      frameRef.current++;
      const frame = frameRef.current;

      drawBackground(frame);
      drawParticles();
      drawCharacter(frame);
      drawText(frame);

      // Speed lines effect
      if (frame % 10 < 5) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          const y = Math.random() * canvas.height;
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    }

    if (isPlaying) {
      animate();
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <h1 style={{
        color: 'white',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        marginBottom: '20px',
        fontSize: '48px'
      }}>
        🎌 Anime Video Generator
      </h1>

      <canvas
        ref={canvasRef}
        style={{
          border: '4px solid white',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          maxWidth: '100%',
          height: 'auto'
        }}
      />

      <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            padding: '15px 40px',
            fontSize: '20px',
            fontWeight: 'bold',
            color: 'white',
            background: isPlaying ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
          }}
        >
          {isPlaying ? '⏸️ Pause' : '▶️ Play'}
        </button>

        <button
          onClick={() => {
            frameRef.current = 0;
            setIsPlaying(false);
          }}
          style={{
            padding: '15px 40px',
            fontSize: '20px',
            fontWeight: 'bold',
            color: 'white',
            background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
          }}
        >
          🔄 Reset
        </button>
      </div>

      <p style={{
        color: 'white',
        marginTop: '20px',
        fontSize: '18px',
        textAlign: 'center',
        maxWidth: '600px',
        textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
      }}>
        Watch the anime character come to life with dynamic animations, colorful particles, and magical effects!
      </p>
    </div>
  );
}
