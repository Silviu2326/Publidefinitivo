import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { InteractionPoint, AgentType } from '../types';

interface HolographicGlobeProps {
  interactions: InteractionPoint[];
  width?: number;
  height?: number;
}

const colorMap = {
  [AgentType.VOICE]: '#00E0FF', // Cyan
  [AgentType.SCRIBE]: '#FACC15', // Yellow
  [AgentType.CLOSER]: '#00FF94', // Green
  [AgentType.HUNTER]: '#A855F7', // Purple
};

export const HolographicGlobe: React.FC<HolographicGlobeProps> = ({ interactions, width = 800, height = 600 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoverInfo, setHoverInfo] = useState<{ x: number, y: number, data: InteractionPoint } | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const projection = d3.geoOrthographic()
      .scale(height / 2.2)
      .translate([width / 2, height / 2])
      .clipAngle(90);

    const path = d3.geoPath(projection, context);
    
    // Create a sphere grid (Graticule)
    const graticule = d3.geoGraticule();
    
    let currentRotation = 0;

    const render = () => {
      // Clear
      context.clearRect(0, 0, width, height);
      
      // Update rotation
      currentRotation += 0.2;
      projection.rotate([currentRotation, -15]);

      // 1. Draw Globe Background (Atmosphere)
      const grad = context.createRadialGradient(width/2, height/2, height/2.2 - 20, width/2, height/2, height/2.2 + 20);
      grad.addColorStop(0, 'rgba(5, 5, 5, 1)');
      grad.addColorStop(1, 'rgba(0, 224, 255, 0.1)'); // Cyan glow
      context.fillStyle = '#050505';
      context.beginPath();
      path({ type: 'Sphere' });
      context.fill();

      // 2. Draw Graticule (Grid) - Back (faint)
      context.beginPath();
      context.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      context.lineWidth = 0.5;
      path(graticule());
      context.stroke();

      // 3. Draw Horizon/Sphere Border
      context.beginPath();
      context.strokeStyle = 'rgba(0, 224, 255, 0.4)';
      context.lineWidth = 1.5;
      path({ type: 'Sphere' });
      context.stroke();

      // 4. Draw Interactions
      interactions.forEach(point => {
        // Only draw if visible on this side of the globe
        const center = projection([point.lng, point.lat]);
        if (!center) return; // Behind the globe

        // Pulsing effect based on time
        const age = Date.now() - point.timestamp;
        const pulse = (Math.sin(Date.now() / 200) + 1) / 2; // 0 to 1
        
        context.beginPath();
        context.fillStyle = colorMap[point.type];
        // Dynamic size based on pulse
        const radius = 2 + (pulse * 2); 
        context.arc(center[0], center[1], radius, 0, 2 * Math.PI);
        context.fill();

        // Rings
        context.beginPath();
        context.strokeStyle = colorMap[point.type];
        context.lineWidth = 0.5;
        context.arc(center[0], center[1], radius * 2, 0, 2 * Math.PI);
        context.stroke();
        
        // Draw connection line to center (HQ roughly at 0,0 for demo or NY)
        // Simplified arc: just a line to a fixed point to visualize "connections"
        // In a real app we'd use d3 geoInterpolate
      });

      // 5. Headquarters Marker (Fixed imaginary location)
      const hq = projection([-74, 40]); // NYC
      if (hq) {
         context.beginPath();
         context.fillStyle = '#ffffff';
         context.arc(hq[0], hq[1], 3, 0, 2 * Math.PI);
         context.fill();
         // HQ Label
         context.fillStyle = 'rgba(255,255,255,0.5)';
         context.font = '10px JetBrains Mono';
         context.fillText('HQ', hq[0] + 8, hq[1] + 3);
      }
    };

    const timer = d3.timer(render);

    // Mouse Interaction for Tooltip
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Simple hit detection (distance based on projected screen coords)
      // Optimized: find closest point within threshold
      let found = null;
      let minDist = 20;

      for (const point of interactions) {
        const coords = projection([point.lng, point.lat]);
        if (!coords) continue;
        const dx = x - coords[0];
        const dy = y - coords[1];
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < minDist) {
          minDist = dist;
          found = { x: coords[0] + rect.left, y: coords[1] + rect.top, data: point };
        }
      }
      
      setHoverInfo(found);
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      timer.stop();
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [width, height, interactions]);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <canvas 
        ref={canvasRef} 
        width={width} 
        height={height}
        className="cursor-crosshair opacity-90 hover:opacity-100 transition-opacity duration-500"
      />
      
      {/* Floating Tooltip */}
      {hoverInfo && (
        <div 
          className="absolute pointer-events-none z-50 bg-astro-black/90 border border-astro-cyan/30 p-3 rounded shadow-[0_0_20px_rgba(0,224,255,0.15)] backdrop-blur-sm"
          style={{ 
            left: hoverInfo.x + 10, 
            top: hoverInfo.y - 10,
            transform: 'translate(0, -100%)'
          }}
        >
          <div className="flex items-center gap-2 mb-1">
             <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colorMap[hoverInfo.data.type] }}></div>
             <span className="text-xs font-bold font-mono text-gray-200">{hoverInfo.data.type}</span>
          </div>
          <div className="text-sm text-white font-medium">{hoverInfo.data.info}</div>
          {hoverInfo.data.value && (
            <div className="text-xs font-mono text-astro-green mt-1">{hoverInfo.data.value}</div>
          )}
        </div>
      )}
    </div>
  );
};