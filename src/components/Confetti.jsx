import React, { useEffect, useRef } from 'react';

export default function Confetti() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let confettiParticles = [];
    let confettiW = 0;
    let confettiH = 0;

    function resizeConfetti() {
      confettiW = canvas.width = window.innerWidth;
      confettiH = canvas.height = window.innerHeight;
    }

    class ConfettiParticle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 6 + Math.random() * 7;
        this.color = `hsl(${Math.random() * 360}, 90%, 60%)`;
        this.speedX = (Math.random() - 0.5) * 16;
        this.speedY = -(12 + Math.random() * 16);
        this.gravity = 0.35 + Math.random() * 0.35;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 8;
        this.alpha = 1;
        this.decay = 0.007 + Math.random() * 0.007;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += this.gravity;
        this.rotation += this.rotationSpeed;
        this.alpha -= this.decay;
      }
      draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
      }
    }

    function triggerConfetti() {
      resizeConfetti();
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;

      // Add a blast of particles
      for (let i = 0; i < 160; i++) {
        confettiParticles.push(new ConfettiParticle(cx, cy));
      }
      
      // Start loop if not already running
      if (!animationFrameId) {
        animateConfetti();
      }
    }

    function animateConfetti() {
      ctx.clearRect(0, 0, confettiW, confettiH);
      let active = false;

      for (let i = confettiParticles.length - 1; i >= 0; i--) {
        const p = confettiParticles[i];
        p.update();
        p.draw();
        if (p.alpha > 0) {
          active = true;
        } else {
          confettiParticles.splice(i, 1);
        }
      }

      if (active) {
        animationFrameId = requestAnimationFrame(animateConfetti);
      } else {
        ctx.clearRect(0, 0, confettiW, confettiH);
        animationFrameId = null;
      }
    }

    // Listen to custom window event to trigger confetti from anywhere
    const handleTrigger = () => {
      triggerConfetti();
    };

    window.addEventListener('trigger-confetti', handleTrigger);
    window.addEventListener('resize', resizeConfetti);

    return () => {
      window.removeEventListener('trigger-confetti', handleTrigger);
      window.removeEventListener('resize', resizeConfetti);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return <canvas ref={canvasRef} id="confetti-canvas" />;
}
