"use client";

import React, { useEffect, useRef } from "react";

/**
 * TiltCard - A 3D tiltable card component using vanilla-tilt.js
 * Provides interactive hover effects with perspective transforms.
 */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  options?: {
    max?: number;
    speed?: number;
    glare?: boolean;
    "max-glare"?: number;
    scale?: number;
    perspective?: number;
  };
}

export default function TiltCard({ children, className = "", options = {} }: TiltCardProps) {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = tiltRef.current;
    if (!node) return;

    // Dynamic import of vanilla-tilt for client-side only
    import("vanilla-tilt").then((VanillaTilt) => {
      VanillaTilt.default.init(node, {
        max: options.max ?? 15,
        speed: options.speed ?? 400,
        glare: options.glare ?? true,
        "max-glare": options["max-glare"] ?? 0.3,
        scale: options.scale ?? 1.05,
        perspective: options.perspective ?? 1000,
      });
    });

    return () => {
      // Cleanup vanilla-tilt instance
      const tiltNode = node as HTMLDivElement & { vanillaTilt?: { destroy: () => void } };
      if (tiltNode?.vanillaTilt) {
        tiltNode.vanillaTilt.destroy();
      }
    };
  }, [options]);

  return (
    <div ref={tiltRef} className={`transform-gpu ${className}`}>
      {children}
    </div>
  );
}
