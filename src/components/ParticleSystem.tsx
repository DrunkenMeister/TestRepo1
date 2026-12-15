'use client';

import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';

interface ParticleSystemProps {
  count?: number;
  color1?: string;
  color2?: string;
}

export function ParticleSystem({ count = 2000, color1 = '#00ff88', color2 = '#ffd700' }: ParticleSystemProps) {
  const positionsRef = useRef<Float32Array | null>(null);
  const velocitiesRef = useRef<Float32Array | null>(null);
  const colorsRef = useRef<Float32Array | null>(null);
  const sizesRef = useRef<Float32Array | null>(null);
  const timeRef = useRef(0);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const c1 = new THREE.Color(color1);
    const c2 = new THREE.Color(color2);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Distribute in a sphere with higher density near center
      const radius = Math.pow(Math.random(), 0.5) * 50;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);
      
      // Velocity for orbital motion
      velocities[i3] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;
      
      // Color interpolation
      const t = Math.random();
      const color = c1.clone().lerp(c2, t);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
      
      // Size variation
      sizes[i] = Math.random() * 2 + 0.5;
    }

    positionsRef.current = positions;
    velocitiesRef.current = velocities;
    colorsRef.current = colors;
    sizesRef.current = sizes;

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    return geo;
  }, [count, color1, color2]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 1,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  useEffect(() => {
    let animationId: number;
    const animate = () => {
      timeRef.current += 0.01;
      
      if (positionsRef.current && velocitiesRef.current) {
        const positions = positionsRef.current;
        const velocities = velocitiesRef.current;
        
        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          
          // Orbital motion with time variation
          const r = Math.sqrt(positions[i3] ** 2 + positions[i3 + 1] ** 2 + positions[i3 + 2] ** 2);
          const orbitalSpeed = 0.0005 / Math.max(r, 1);
          
          // Rotate around Y axis
          const cos = Math.cos(orbitalSpeed);
          const sin = Math.sin(orbitalSpeed);
          const x = positions[i3];
          const z = positions[i3 + 2];
          positions[i3] = x * cos - z * sin;
          positions[i3 + 2] = x * sin + z * cos;
          
          // Add subtle noise
          positions[i3] += velocities[i3] * Math.sin(timeRef.current * 0.1 + i);
          positions[i3 + 1] += velocities[i3 + 1] * Math.cos(timeRef.current * 0.1 + i);
          positions[i3 + 2] += velocities[i3 + 2] * Math.sin(timeRef.current * 0.05 + i);
          
          // Boundary check - wrap around
          const dist = Math.sqrt(positions[i3] ** 2 + positions[i3 + 1] ** 2 + positions[i3 + 2] ** 2);
          if (dist > 60) {
            const scale = 50 / dist;
            positions[i3] *= scale;
            positions[i3 + 1] *= scale;
            positions[i3 + 2] *= scale;
          }
        }
        
        geometry.attributes.position.needsUpdate = true;
      }
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    return () => cancelAnimationFrame(animationId);
  }, [count, geometry]);

  return (
    <points geometry={geometry} material={material} />
  );
}

export function ParticleCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 30], fov: 50, near: 0.1, far: 1000, zoom: 1 }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -2 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ParticleSystem />
      <ambientLight intensity={0.5} />
    </Canvas>
  );
}