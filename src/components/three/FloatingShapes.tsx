"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * FloatingShapes - Three.js powered floating 3D decorative shapes.
 * Renders triangles, spheres, and cubes with neon glow that float in the background.
 */

/* Individual animated shape component */
function Shape({
  geometry,
  position,
  color,
  speed,
  rotationAxis,
}: {
  geometry: THREE.BufferGeometry;
  position: [number, number, number];
  color: string;
  speed: number;
  rotationAxis: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    // Floating animation
    meshRef.current.position.y = initialY + Math.sin(t * speed) * 0.5;
    // Rotation
    meshRef.current.rotation.x += rotationAxis[0] * 0.005;
    meshRef.current.rotation.y += rotationAxis[1] * 0.005;
    meshRef.current.rotation.z += rotationAxis[2] * 0.005;
  });

  return (
    <mesh ref={meshRef} position={position} geometry={geometry}>
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.10}
        wireframe
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

/* Scene containing all floating shapes (reduced set for performance) */
function Scene() {
  const shapes = useMemo(() => {
    const items: {
      geometry: THREE.BufferGeometry;
      position: [number, number, number];
      color: string;
      speed: number;
      rotationAxis: [number, number, number];
    }[] = [];

    // 2 Pyramids / Tetrahedrons
    for (let i = 0; i < 2; i++) {
      items.push({
        geometry: new THREE.TetrahedronGeometry(0.8 + Math.random() * 0.4),
        position: [
          (i === 0 ? -4 : 4) + (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 5,
          -2 - Math.random() * 2,
        ],
        color: "#FACC15",
        speed: 0.3 + Math.random() * 0.3,
        rotationAxis: [Math.random(), Math.random(), Math.random()],
      });
    }

    // 1 Sphere
    items.push({
      geometry: new THREE.SphereGeometry(0.45, 16, 16),
      position: [
        (Math.random() - 0.5) * 6,
        2 + Math.random() * 2,
        -2 - Math.random() * 2,
      ],
      color: "#FDE047",
      speed: 0.35 + Math.random() * 0.3,
      rotationAxis: [Math.random(), Math.random(), Math.random()],
    });

    // 1 Cube
    items.push({
      geometry: new THREE.BoxGeometry(0.55, 0.55, 0.55),
      position: [
        3 + (Math.random() - 0.5) * 2,
        -2 + (Math.random() - 0.5) * 2,
        -2 - Math.random() * 2,
      ],
      color: "#EAB308",
      speed: 0.25 + Math.random() * 0.25,
      rotationAxis: [Math.random(), Math.random(), Math.random()],
    });

    // 1 Octahedron
    items.push({
      geometry: new THREE.OctahedronGeometry(0.5),
      position: [
        -3 + (Math.random() - 0.5) * 2,
        -1 + (Math.random() - 0.5) * 2,
        -2 - Math.random() * 2,
      ],
      color: "#FEF08A",
      speed: 0.3 + Math.random() * 0.3,
      rotationAxis: [Math.random(), Math.random(), Math.random()],
    });

    return items;
  }, []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#FACC15" />
      <pointLight position={[-5, -5, 5]} intensity={0.3} color="#FDE047" />
      {shapes.map((shape, i) => (
        <Shape key={i} {...shape} />
      ))}
    </>
  );
}

export default function FloatingShapes({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        style={{ width: "100%", height: "100%" }}
        dpr={[1, 1.5]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
