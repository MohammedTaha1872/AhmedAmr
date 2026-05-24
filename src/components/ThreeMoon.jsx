import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeMoon() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let moonMesh, moonRenderer, moonScene, moonCamera;
    let animationFrameId, parallaxFrameId;
    let targetX = 0;
    let targetY = 0;

    const width = container.clientWidth || 200;
    const height = container.clientHeight || 200;

    // Create textures procedurally
    function createMoonTextures() {
      const size = 512;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      
      // Base texture color
      ctx.fillStyle = '#eedca5';
      ctx.fillRect(0, 0, size, size);
      
      // Procedural craters
      for (let i = 0; i < 45; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        const r = 4 + Math.random() * 26;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, 'rgba(160, 130, 100, 0.55)');
        grad.addColorStop(0.8, 'rgba(110, 85, 65, 0.25)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Bump map texture canvas
      const bumpCanvas = document.createElement('canvas');
      bumpCanvas.width = size;
      bumpCanvas.height = size;
      const bCtx = bumpCanvas.getContext('2d');
      
      bCtx.fillStyle = '#808080';
      bCtx.fillRect(0, 0, size, size);
      
      for (let i = 0; i < 45; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        const r = 4 + Math.random() * 26;
        const grad = bCtx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, 'rgba(40, 40, 40, 0.6)');
        grad.addColorStop(0.9, 'rgba(128, 128, 128, 0)');
        grad.addColorStop(1, 'rgba(128,128,128,0)');
        bCtx.fillStyle = grad;
        bCtx.beginPath();
        bCtx.arc(x, y, r, 0, Math.PI * 2);
        bCtx.fill();
      }
      
      return {
        map: new THREE.CanvasTexture(canvas),
        bumpMap: new THREE.CanvasTexture(bumpCanvas)
      };
    }

    // Initialize scene
    moonScene = new THREE.Scene();
    
    // Camera
    moonCamera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    moonCamera.position.z = 5.2;
    
    // Renderer
    moonRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    moonRenderer.setSize(width, height);
    moonRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    container.innerHTML = '';
    container.appendChild(moonRenderer.domElement);
    
    // Moon geometry & material
    const textures = createMoonTextures();
    const geometry = new THREE.SphereGeometry(1.85, 64, 64);
    
    const material = new THREE.MeshStandardMaterial({
      map: textures.map,
      bumpMap: textures.bumpMap,
      bumpScale: 0.18,
      roughness: 0.82,
      metalness: 0.08
    });
    
    moonMesh = new THREE.Mesh(geometry, material);
    moonScene.add(moonMesh);
    
    // Lights
    const ambientLight = new THREE.AmbientLight(0x0a0c24, 2.5); 
    moonScene.add(ambientLight);
    
    const dirLight1 = new THREE.DirectionalLight(0xffdf80, 2.4); 
    dirLight1.position.set(5, 3, 5);
    moonScene.add(dirLight1);
    
    const dirLight2 = new THREE.DirectionalLight(0xff3366, 1.4); 
    dirLight2.position.set(-5, -2, -5);
    moonScene.add(dirLight2);
    
    // Animation loop
    function animate() {
      moonMesh.rotation.y += 0.0035;
      moonRenderer.render(moonScene, moonCamera);
      animationFrameId = requestAnimationFrame(animate);
    }
    animate();
    
    // Mouse Parallax handlers
    const handleMouseMove = (e) => {
      const mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      targetX = mouseX * 0.35;
      targetY = mouseY * 0.35;
    };
    document.addEventListener('mousemove', handleMouseMove);
    
    function updateParallax() {
      if (moonMesh) {
        moonMesh.rotation.x += (targetY - moonMesh.rotation.x) * 0.05;
        moonMesh.rotation.y += (targetX * 0.1);
      }
      parallaxFrameId = requestAnimationFrame(updateParallax);
    }
    updateParallax();
    
    // Resize handler
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (moonCamera && moonRenderer) {
        moonCamera.aspect = w / h;
        moonCamera.updateProjectionMatrix();
        moonRenderer.setSize(w, h);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      cancelAnimationFrame(parallaxFrameId);
      if (moonRenderer) {
        moonRenderer.dispose();
      }
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="moon-3d-wrap">
      <div 
        ref={containerRef} 
        id="three-moon-container" 
        style={{ 
          width: '200px', 
          height: '200px', 
          filter: 'drop-shadow(0 0 25px rgba(255,167,81,0.55)) drop-shadow(0 0 45px rgba(255,51,102,0.3))' 
        }} 
      />
    </div>
  );
}
