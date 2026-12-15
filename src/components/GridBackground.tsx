'use client';

import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';

interface GridBackgroundProps {
  color1?: string;
  color2?: string;
  gridSize?: number;
  divisions?: number;
}

export function GridBackground({ 
  color1 = '#00ff88', 
  color2 = '#ffd700', 
  gridSize = 100, 
  divisions = 50 
}: GridBackgroundProps) {
  const timeRef = useRef(0);
  const gridRef = useRef<THREE.Group | null>(null);
  const lineMaterialRef = useRef<THREE.LineBasicMaterial | null>(null);
  const glowMaterialRef = useRef<THREE.LineBasicMaterial | null>(null);

  const materials = useMemo(() => {
    const lineMat = new THREE.LineBasicMaterial({
      color: color1,
      transparent: true,
      opacity: 0.15,
      depthWrite: false,
    });
    
    const glowMat = new THREE.LineBasicMaterial({
      color: color2,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    
    lineMaterialRef.current = lineMat;
    glowMaterialRef.current = glowMat;
    
    return { lineMat, glowMat };
  }, [color1, color2]);

  useEffect(() => {
    const animate = () => {
      timeRef.current += 0.001;
      
      if (gridRef.current && lineMaterialRef.current && glowMaterialRef.current) {
        // Animate grid lines
        const offset = (timeRef.current * 10) % (gridSize / divisions);
        gridRef.current.position.z = -offset;
        
        // Pulse opacity
        const pulse = 0.5 + 0.3 * Math.sin(timeRef.current * 2);
        lineMaterialRef.current.opacity = 0.1 * pulse;
        glowMaterialRef.current.opacity = 0.2 * pulse;
      }
      
      requestAnimationFrame(animate);
    };
    
    animate();
  }, [gridSize, divisions]);

  const createGrid = () => {
    const group = new THREE.Group();
    const step = gridSize / divisions;
    const halfSize = gridSize / 2;
    
    const lineGeo = new THREE.BufferGeometry();
    const positions: number[] = [];
    const glowPositions: number[] = [];
    
    // Main grid lines
    for (let i = 0; i <= divisions; i++) {
      const pos = -halfSize + i * step;
      
      // X lines
      positions.push(-halfSize, 0, pos, halfSize, 0, pos);
      if (i % 5 === 0) {
        glowPositions.push(-halfSize, 0.1, pos, halfSize, 0.1, pos);
      }
      
      // Z lines
      positions.push(pos, 0, -halfSize, pos, 0, halfSize);
      if (i % 5 === 0) {
        glowPositions.push(pos, 0.1, -halfSize, pos, 0.1, halfSize);
      }
    }
    
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    
    const mainLines = new THREE.LineSegments(lineGeo, lineMaterialRef.current!);
    group.add(mainLines);
    
    // Glow lines (every 5th)
    if (glowPositions.length > 0) {
      const glowGeo = new THREE.BufferGeometry();
      glowGeo.setAttribute('position', new THREE.Float32BufferAttribute(glowPositions, 3));
      const glowLines = new THREE.LineSegments(glowGeo, glowMaterialRef.current!);
      group.add(glowLines);
    }
    
    // Add corner markers
    const markerGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const markerMat = new THREE.MeshBasicMaterial({ 
      color: color1, 
      transparent: true, 
      opacity: 0.5 
    });
    
    const corners = [
      [-halfSize, 0, -halfSize],
      [halfSize, 0, -halfSize],
      [-halfSize, 0, halfSize],
      [halfSize, 0, halfSize],
    ];
    
    corners.forEach(([x, y, z]) => {
      const marker = new THREE.Mesh(markerGeo, markerMat);
      marker.position.set(x, y, z);
      group.add(marker);
    });
    
    gridRef.current = group;
    return group;
  };

  return (
    <group ref={createGrid} rotation={[-Math.PI / 2, 0, 0]} />
  );
}

export function GridCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 50, 0], fov: 50, near: 0.1, far: 1000, zoom: 1 }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -3 }}
      gl={{ alpha: true, antialias: true }}
    >
      <GridBackground />
      <ambientLight intensity={0.5} />
    </Canvas>
  );
}