import React, { useEffect, useRef } from 'react';

export default function BgCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let stars = [];
    let sparkles = [];
    let shootingStars = [];
    let bgW = 0;
    let bgH = 0;

    function resizeBg() {
      bgW = canvas.width = window.innerWidth;
      bgH = canvas.height = window.innerHeight;
    }

    class Star {
      constructor() {
        this.x = Math.random() * bgW;
        this.y = Math.random() * bgH;
        this.size = Math.random() * 1.5;
        this.alpha = Math.random();
        this.speed = 0.005 + Math.random() * 0.015;
      }
      update() {
        this.alpha += this.speed;
        if (this.alpha > 1 || this.alpha < 0) {
          this.speed = -this.speed;
        }
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    class Sparkle {
      constructor() {
        this.x = Math.random() * bgW;
        this.y = bgH + Math.random() * 50;
        this.size = 1 + Math.random() * 2.2;
        this.speedY = -(0.4 + Math.random() * 1.2);
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.alpha = 0.4 + Math.random() * 0.6;
        this.decay = 0.0015 + Math.random() * 0.0035;
        this.hue = 35 + Math.floor(Math.random() * 20); // Gold HSL
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.alpha -= this.decay;
      }
      draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        
        ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${this.alpha * 0.25})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2.2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${this.alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
      }
    }

    class ShootingStar {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * bgW;
        this.y = 0;
        this.len = 60 + Math.random() * 90;
        this.speedX = 5 + Math.random() * 7;
        this.speedY = 5 + Math.random() * 7;
        this.alpha = 0.9 + Math.random() * 0.1;
        this.decay = 0.008 + Math.random() * 0.015;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.decay;
        if (this.alpha <= 0) {
          this.x = -150;
          this.y = -150;
          this.alpha = 0;
        }
      }
      draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        const grad = ctx.createLinearGradient(this.x, this.y, this.x - this.speedX * 4, this.y - this.speedY * 4);
        grad.addColorStop(0, '#fff');
        grad.addColorStop(0.4, 'rgba(255, 226, 89, 0.45)');
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.speedX * 4, this.y - this.speedY * 4);
        ctx.stroke();
        ctx.restore();
      }
    }

    class Heart {
      constructor() {
        this.x = Math.random() * bgW;
        this.y = bgH + Math.random() * 50;
        this.size = 6 + Math.random() * 8;
        this.speedY = -(0.3 + Math.random() * 0.7);
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.alpha = 0.3 + Math.random() * 0.6;
        this.decay = 0.001 + Math.random() * 0.0025;
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.alpha -= this.decay;
      }
      draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.fillStyle = `rgba(255, 105, 180, ${this.alpha * 0.35})`;
        ctx.beginPath();
        const x = this.x;
        const y = this.y;
        const size = this.size;
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
        ctx.bezierCurveTo(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
        ctx.fill();
        ctx.restore();
      }
    }

    resizeBg();
    window.addEventListener('resize', resizeBg);

    // Initialize stars
    for (let i = 0; i < 90; i++) {
      stars.push(new Star());
    }

    let hearts = [];
    shootingStars = [new ShootingStar()];

    function animateBg() {
      ctx.fillStyle = 'rgba(8, 10, 20, 0.2)';
      ctx.fillRect(0, 0, bgW, bgH);

      stars.forEach(s => {
        s.update();
        s.draw();
      });

      if (sparkles.length < 40 && Math.random() < 0.2) {
        sparkles.push(new Sparkle());
      }

      sparkles.forEach((s, idx) => {
        s.update();
        s.draw();
        if (s.alpha <= 0 || s.y < 0) {
          sparkles.splice(idx, 1);
        }
      });

      if (hearts.length < 15 && Math.random() < 0.05) {
        hearts.push(new Heart());
      }

      hearts.forEach((h, idx) => {
        h.update();
        h.draw();
        if (h.alpha <= 0 || h.y < -20) {
          hearts.splice(idx, 1);
        }
      });

      shootingStars.forEach(s => {
        s.update();
        s.draw();
      });

      if (Math.random() < 0.003) {
        shootingStars.forEach(s => {
          if (s.alpha <= 0) s.reset();
        });
      }

      animationFrameId = requestAnimationFrame(animateBg);
    }

    animateBg();

    return () => {
      window.removeEventListener('resize', resizeBg);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} id="bg-canvas" />;
}
