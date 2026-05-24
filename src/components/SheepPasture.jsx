import React, { useEffect, useRef } from 'react';

export default function SheepPasture() {
  const pastureRef = useRef(null);

  useEffect(() => {
    const pasture = pastureRef.current;
    if (!pasture) return;

    function spawnSheep() {
      const sheep = document.createElement('div');
      sheep.className = 'sheep';
      
      const waddler = document.createElement('div');
      waddler.className = 'sheep-waddler';
      waddler.innerHTML = '🐑';
      
      sheep.appendChild(waddler);
      
      const scale = 0.7 + Math.random() * 0.6;
      sheep.style.fontSize = (2.2 * scale) + 'rem';
      sheep.style.bottom = Math.floor(Math.random() * 20) + 'px';
      
      const walkDuration = 14 + Math.random() * 8; 
      sheep.style.animation = `walkAcross ${walkDuration}s linear forwards`;
      
      const waddleDuration = 0.4 + Math.random() * 0.3; 
      waddler.style.animation = `walkBob ${waddleDuration}s ease-in-out infinite alternate`;
      
      pasture.appendChild(sheep);
      
      setTimeout(() => {
        sheep.remove();
      }, walkDuration * 1000);
    }

    // Spawn initial sheep
    spawnSheep();

    // Spawn more walking sheep periodically
    const interval = setInterval(spawnSheep, 5000);

    return () => {
      clearInterval(interval);
      if (pasture) {
        pasture.innerHTML = '';
      }
    };
  }, []);

  return <div ref={pastureRef} className="sheep-pasture" id="sheep-pasture" />;
}
