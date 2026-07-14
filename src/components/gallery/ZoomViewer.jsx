import React, { useState, useRef } from 'react';

/**
 * A beautiful desk hover magnifier zoom viewer.
 * On mouse movement, it displays an overlay with background-position scaling 
 * to allow collectors to inspect textures and fine details.
 */
export function ZoomViewer({ src, alt, className = '' }) {
  const [showZoom, setShowZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    
    // Calculate percentage offset
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomPos({ x, y });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setShowZoom(true)}
      onMouseLeave={() => setShowZoom(false)}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden cursor-zoom-in rounded-lg bg-obsidian-low ${className}`}
      aria-label="Product image magnifier lens. Hover to zoom."
    >
      {/* Base Image */}
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover select-none pointer-events-none" 
      />
      
      {/* Smooth zoom overlay panel */}
      {showZoom && (
        <div
          className="absolute inset-0 pointer-events-none border border-copper/10 rounded-lg"
          style={{
            backgroundImage: `url(${src})`,
            backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
            backgroundSize: '220%', // 2.2x zoom
            backgroundRepeat: 'no-repeat',
            animation: 'fadeIn 0.2s ease-out forwards',
          }}
        />
      )}
    </div>
  );
}
