'use client';

import { MandelbrotCanvas } from './MandelbrotBackground';
import { ParticleCanvas } from './ParticleSystem';
import { GridCanvas } from './GridBackground';

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 z-[-10] overflow-hidden">
      <GridCanvas />
      <ParticleCanvas />
      <MandelbrotCanvas />
      
      {/* Additional CSS-based ambient effects */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,255,136,0.03)_0%,_transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,215,0,0.02)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(0,255,136,0.02)_0%,_transparent_60%)]" />
        
        {/* Scanline overlay */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,_rgba(0,255,136,0.01)_0px,_rgba(0,255,136,0.01)_1px,_transparent_1px,_transparent_3px)]" />
        
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-[linear-gradient(135deg,_rgba(0,255,136,0.1)_0%,_transparent_100%)] rounded-bl-[200px]" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-[linear-gradient(225deg,_rgba(255,215,0,0.1)_0%,_transparent_100%)] rounded-br-[200px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[linear-gradient(45deg,_rgba(0,255,136,0.1)_0%,_transparent_100%)] rounded-tl-[200px]" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[linear-gradient(315deg,_rgba(255,215,0,0.1)_0%,_transparent_100%)] rounded-tr-[200px]" />
      </div>
    </div>
  );
}