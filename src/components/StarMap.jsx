import React, { useEffect, useRef } from 'react';

export default function StarMap() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let starMapAngle = 0;
    let mapStars = [];
    let constellations = [];
    let smParallaxX = 0;
    let smParallaxY = 0;
    let smW = 0;
    let smH = 0;

    function resizeStarMap() {
      const parent = canvas.parentElement;
      smW = canvas.width = parent.clientWidth || 360;
      smH = canvas.height = parent.clientWidth || 360; 
    }

    function generateStarMap() {
      mapStars = [];
      constellations = [];
      const count = 180;
      const radius = Math.min(smW, smH) * 0.45;
      
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random()) * radius;
        mapStars.push({
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          size: 0.5 + Math.random() * 1.5,
          alpha: 0.3 + Math.random() * 0.7,
          twinkleSpeed: 0.01 + Math.random() * 0.03
        });
      }
      
      for (let c = 0; c < 6; c++) {
        const starIdx1 = Math.floor(Math.random() * count);
        const starIdx2 = Math.floor(Math.random() * count);
        const starIdx3 = Math.floor(Math.random() * count);
        constellations.push([starIdx1, starIdx2, starIdx3]);
      }
    }

    resizeStarMap();
    generateStarMap();

    function animateStarMap() {
      ctx.clearRect(0, 0, smW, smH);
      
      const cx = smW / 2;
      const cy = smH / 2;
      const radius = Math.min(smW, smH) * 0.45;
      
      // Celestial background gradient
      const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      bgGrad.addColorStop(0, '#0c0724');
      bgGrad.addColorStop(0.7, '#04020a');
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
      
      // Outer border
      ctx.strokeStyle = 'rgba(255, 226, 89, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      
      // Outer ticks
      ctx.strokeStyle = 'rgba(255, 226, 89, 0.25)';
      ctx.lineWidth = 1;
      for (let d = 0; d < 360; d += 30) {
        const rad = (d * Math.PI) / 180;
        const x1 = cx + Math.cos(rad) * radius;
        const y1 = cy + Math.sin(rad) * radius;
        const x2 = cx + Math.cos(rad) * (radius - 8);
        const y2 = cy + Math.sin(rad) * (radius - 8);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      
      // Draw translated elements (twinkling stars & constellation lines)
      ctx.save();
      ctx.translate(cx + smParallaxX, cy + smParallaxY);
      ctx.rotate(starMapAngle);
      
      starMapAngle += 0.0008;
      
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      constellations.forEach(con => {
        ctx.beginPath();
        ctx.moveTo(mapStars[con[0]].x, mapStars[con[0]].y);
        ctx.lineTo(mapStars[con[1]].x, mapStars[con[1]].y);
        ctx.lineTo(mapStars[con[2]].x, mapStars[con[2]].y);
        ctx.stroke();
      });
      
      mapStars.forEach(s => {
        s.alpha += (Math.random() - 0.5) * s.twinkleSpeed;
        if (s.alpha > 1) s.alpha = 1;
        if (s.alpha < 0.2) s.alpha = 0.2;
        
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * 0.35})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      });
      
      ctx.restore();
      
      // N, S, E, W text labels
      ctx.fillStyle = 'rgba(255, 226, 89, 0.7)';
      ctx.font = '10px Cairo';
      ctx.textAlign = 'center';
      ctx.fillText('N', cx, cy - radius + 15);
      ctx.fillText('S', cx, cy + radius - 5);
      ctx.fillText('E', cx + radius - 15, cy + 3);
      ctx.fillText('W', cx - radius + 15, cy + 3);
      
      animationFrameId = requestAnimationFrame(animateStarMap);
    }

    animateStarMap();

    // Mouse Parallax inside the section
    const section = canvas.closest('section') || document.body;
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left - smW / 2) / (smW / 2);
      const my = (e.clientY - rect.top - smH / 2) / (smH / 2);
      smParallaxX = mx * 12;
      smParallaxY = my * 12;
    };
    
    section.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      resizeStarMap();
      generateStarMap();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{ 
      position: 'relative', 
      display: 'inline-block', 
      maxWidth: '100%', 
      borderRadius: '50%', 
      boxShadow: '0 0 35px rgba(255, 226, 89, 0.15)', 
      background: '#04020a' 
    }}>
      <canvas ref={canvasRef} id="star-map-canvas" style={{ display: 'block', borderRadius: '50%', maxWidth: '100%' }} />
    </div>
  );
}
