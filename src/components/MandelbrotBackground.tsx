'use client';

import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { Html } from '@react-three/drei';

const mandelbrotVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const mandelbrotFragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uZoom;
  uniform vec2 uCenter;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  
  varying vec2 vUv;
  
  // Smooth Mandelbrot iteration
  float mandelbrot(vec2 c, float maxIter) {
    vec2 z = vec2(0.0);
    float iter = 0.0;
    for (int i = 0; i < 100; i++) {
      if (i >= int(maxIter)) break;
      float x2 = z.x * z.x - z.y * z.y;
      float y2 = 2.0 * z.x * z.y;
      z = vec2(x2, y2) + c;
      if (dot(z, z) > 4.0) break;
      iter += 1.0;
    }
    // Smooth coloring
    if (iter < maxIter) {
      float log_zn = log(dot(z, z)) * 0.5;
      float nu = log(log_zn / log(2.0)) / log(2.0);
      iter = iter + 1.0 - nu;
    }
    return iter;
  }
  
  // Julia set variation
  float julia(vec2 z, vec2 c, float maxIter) {
    float iter = 0.0;
    for (int i = 0; i < 100; i++) {
      if (i >= int(maxIter)) break;
      float x2 = z.x * z.x - z.y * z.y;
      float y2 = 2.0 * z.x * z.y;
      z = vec2(x2, y2) + c;
      if (dot(z, z) > 4.0) break;
      iter += 1.0;
    }
    return iter;
  }
  
  vec3 palette(float t) {
    vec3 a = vec3(0.0, 0.0, 0.0);
    vec3 b = vec3(0.5, 0.5, 0.5);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.0, 0.33, 0.67);
    return a + b * cos(6.28318 * (c * t + d));
  }
  
  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
    
    // Animated zoom and pan
    float zoom = uZoom * (1.0 + 0.3 * sin(uTime * 0.1));
    vec2 center = uCenter + vec2(0.01 * sin(uTime * 0.05), 0.01 * cos(uTime * 0.07));
    
    vec2 c = center + uv / zoom;
    
    // Multiple fractal layers
    float m1 = mandelbrot(c, 80.0);
    float m2 = mandelbrot(c * 1.5 + vec2(0.3, 0.1) * sin(uTime * 0.02), 60.0);
    float m3 = julia(c, vec2(-0.7, 0.27015) + vec2(0.01 * sin(uTime * 0.03), 0.01 * cos(uTime * 0.04)), 50.0);
    
    float combined = (m1 + m2 * 0.5 + m3 * 0.3) / 1.8;
    
    // Color mapping with time variation
    float t = combined * 0.05 + uTime * 0.02;
    vec3 color = palette(t);
    
    // Apply custom colors
    color = mix(uColor1, uColor2, smoothstep(0.0, 1.0, fract(t * 2.0)));
    color = mix(color, uColor3, smoothstep(0.5, 1.0, fract(t * 3.0)));
    
    // Add glow effect
    float glow = 1.0 - smoothstep(0.0, 50.0, combined);
    color += vec3(glow * 0.3, glow * 0.1, glow * 0.5) * uColor2;
    
    // Vignette
    float vignette = 1.0 - 0.3 * length(uv) / length(0.5 * uResolution / min(uResolution.x, uResolution.y));
    color *= vignette;
    
    // Subtle scanlines for technical feel
    float scanlines = 1.0 - 0.03 * sin(gl_FragCoord.y * 2.0 + uTime * 5.0);
    color *= scanlines;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

interface MandelbrotBackgroundProps {
  color1?: string;
  color2?: string;
  color3?: string;
}

export function MandelbrotBackground({ 
  color1 = '#000000', 
  color2 = '#00ff88', 
  color3 = '#ffd700' 
}: MandelbrotBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  const animationRef = useRef<number | null>(null);
  const uniformsRef = useRef<{
    uTime: { value: number };
    uResolution: { value: THREE.Vector2 };
    uZoom: { value: number };
    uCenter: { value: THREE.Vector2 };
    uColor1: { value: THREE.Color };
    uColor2: { value: THREE.Color };
    uColor3: { value: THREE.Color };
  }>({
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(0, 0) },
    uZoom: { value: 1.0 },
    uCenter: { value: new THREE.Vector2(-0.5, 0.0) },
    uColor1: { value: new THREE.Color(color1) },
    uColor2: { value: new THREE.Color(color2) },
    uColor3: { value: new THREE.Color(color3) },
  });

  const material = useMemo(() => {
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2() },
      uZoom: { value: 1.0 },
      uCenter: { value: new THREE.Vector2(-0.5, 0.0) },
      uColor1: { value: new THREE.Color(color1) },
      uColor2: { value: new THREE.Color(color2) },
      uColor3: { value: new THREE.Color(color3) },
    };
    uniformsRef.current = uniforms;

    return new THREE.ShaderMaterial({
      uniforms,
      vertexShader: mandelbrotVertexShader,
      fragmentShader: mandelbrotFragmentShader,
    });
  }, [color1, color2, color3]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      
      if (uniformsRef.current) {
        uniformsRef.current.uResolution.value.set(canvas.width, canvas.height);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      timeRef.current += 0.016;
      if (uniformsRef.current) {
        uniformsRef.current.uTime.value = timeRef.current;
      }
      
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
      renderer.setSize(canvas.width, canvas.height);
      
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const geometry = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      
      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      material.dispose();
    };
  }, [material]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
}

export function MandelbrotCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 1], fov: 50, near: 0.1, far: 1000, zoom: 1 }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: false }}
    >
      <MandelbrotBackground />
    </Canvas>
  );
}