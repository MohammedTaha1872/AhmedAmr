import React, { useState, useEffect } from 'react';

export default function FloatingBalloons() {
  const [items, setItems] = useState([]);
  const [pops, setPops] = useState([]);

  // Procedural Pop sound using Web Audio API
  const playPopSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {
      console.log("AudioContext pop failed:", e);
    }
  };

  // Spawn dynamic floating elements
  useEffect(() => {
    const emojis = ['🎈', '🐑', '🌙', '🏮', '✨', '❤️', '💖', '🌸'];
    const moneySymbols = ['💵', '💸'];

    const spawnItem = (type) => {
      const id = Math.random();
      const glyph = type === 'money' 
        ? moneySymbols[Math.floor(Math.random() * moneySymbols.length)]
        : emojis[Math.floor(Math.random() * emojis.length)];

      const x = Math.random() * 92; // Percent left
      const size = 1.2 + Math.random() * 1.5; // rem
      const duration = 6 + Math.random() * 7; // seconds
      const drift = (Math.random() - 0.5) * 160 + 'px'; // horizontal drift

      const newItem = { id, glyph, x, size, duration, drift, type };
      setItems((prev) => [...prev, newItem]);

      // Auto remove from state after animation completes
      setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== id));
      }, duration * 1000);
    };

    // Spawn initial items
    for (let i = 0; i < 12; i++) {
      spawnItem('emoji');
    }

    // Interval to spawn elements
    const emojiInterval = setInterval(() => spawnItem('emoji'), 1600);
    const moneyInterval = setInterval(() => spawnItem('money'), 2500);

    return () => {
      clearInterval(emojiInterval);
      clearInterval(moneyInterval);
    };
  }, []);

  const handlePop = (e, item) => {
    e.stopPropagation();
    playPopSound();

    // Trigger visual pop particles at the tap position
    const x = e.clientX;
    const y = e.clientY;
    const popId = Math.random();
    
    // Spawn 5 hearts floating away from the pop point
    const particles = Array.from({ length: 6 }).map((_, idx) => {
      const angle = (idx / 6) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const dist = 40 + Math.random() * 40;
      return {
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist,
        emoji: Math.random() > 0.4 ? '❤️' : '✨'
      };
    });

    setPops((prev) => [...prev, { id: popId, x, y, particles }]);

    // Remove pop particle after animation
    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 800);

    // Remove the balloon/element from floating items
    setItems((prev) => prev.filter((i) => i.id !== item.id));
  };

  return (
    <>
      {/* Container for floating balloons/money */}
      <div className="floating-elements">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={(e) => handlePop(e, item)}
            className={`f-item ${item.type === 'money' ? 'money-bill' : ''}`}
            style={{
              left: `${item.x}%`,
              fontSize: `${item.size}rem`,
              animationDuration: `${item.duration}s`,
              cursor: item.glyph === '🎈' ? 'pointer' : 'default',
              pointerEvents: 'auto',
              '--drift': item.drift,
              // Color styles for custom shadows
              color: ['🌙', '🏮', '✨', '🎈'].includes(item.glyph) ? 'var(--gold)' : '#ff4d80',
              textShadow: ['🌙', '🏮', '✨', '🎈'].includes(item.glyph)
                ? '0 0 10px rgba(255, 226, 89, 0.7)'
                : '0 0 10px rgba(255, 77, 128, 0.6)',
            }}
            title={item.glyph === '🎈' ? 'فرقعني! 🎈' : ''}
          >
            {item.glyph}
          </div>
        ))}
      </div>

      {/* Pop particle effects */}
      {pops.map((pop) => (
        <div
          key={pop.id}
          style={{
            position: 'fixed',
            left: pop.x,
            top: pop.y,
            pointerEvents: 'none',
            zIndex: 99999,
          }}
        >
          {pop.particles.map((p, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                fontSize: '1.2rem',
                transform: 'translate(-50%, -50%)',
                animation: 'popFloatOut 0.8s forwards cubic-bezier(0.1, 0.8, 0.2, 1)',
                '--dx': `${p.dx}px`,
                '--dy': `${p.dy}px`
              }}
            >
              {p.emoji}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
