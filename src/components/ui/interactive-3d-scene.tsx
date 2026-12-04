"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

const ACCENTS = [
  { hex: 0x38cdfa, label: "Vision · Cyan", css: "#38cdfa" },
  { hex: 0xfc626a, label: "Reasoning · Coral", css: "#FC626A" },
  { hex: 0xf6ba53, label: "Systems · Gold", css: "#F6BA53" },
];

interface Interactive3DSceneProps {
  className?: string;
  interactiveHint?: boolean;
  compact?: boolean;
}

export default function Interactive3DScene({
  className,
  interactiveHint = true,
  compact = false,
}: Interactive3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [accentIdx, setAccentIdx] = useState(0);
  const accentIdxRef = useRef(0);
  const pulseRef = useRef(0);
  const spinBoostRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = compact ? 5.2 : 4.6;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Outer neural wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: ACCENTS[0].hex,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    rootGroup.add(outerMesh);

    // Inner rotating torus knot core
    const innerGeo = new THREE.TorusKnotGeometry(0.62, 0.18, 96, 16);
    const innerMat = new THREE.MeshStandardMaterial({
      color: ACCENTS[0].hex,
      emissive: ACCENTS[0].hex,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.75,
      wireframe: false,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerMesh);

    // Orbiting rings
    const ringGeo = new THREE.TorusGeometry(1.95, 0.015, 12, 84);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 3;
    rootGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 2.6;
    rootGroup.add(ring2);

    // Particle constellation
    const count = compact ? 110 : 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.6 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: ACCENTS[0].hex,
      size: 0.045,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(ptsGeo, ptsMat);
    rootGroup.add(particles);

    // Lighting for the inner core
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xffffff, 18, 20);
    keyLight.position.set(3, 3, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xfc626a, 12, 20);
    rimLight.position.set(-3, -2, 2);
    scene.add(rimLight);

    // Pointer tracking (global window mousemove keeps it responsive without blocking scroll)
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(window.innerWidth * 0.5, 1);
      const dy = (e.clientY - cy) / Math.max(window.innerHeight * 0.5, 1);
      target.x = Math.max(-1, Math.min(1, dx));
      target.y = Math.max(-1, Math.min(1, dy));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      pointer.x += (target.x - pointer.x) * 0.07;
      pointer.y += (target.y - pointer.y) * 0.07;

      // Decay click pulse & spin boost
      pulseRef.current *= 0.9;
      spinBoostRef.current *= 0.93;

      const scale = 1 + pulseRef.current * 0.18;
      rootGroup.scale.setScalar(scale);

      const accent = ACCENTS[accentIdxRef.current];
      outerMat.color.setHex(accent.hex);
      innerMat.color.setHex(accent.hex);
      innerMat.emissive.setHex(accent.hex);
      ptsMat.color.setHex(accent.hex);

      // Smooth base rotation + mouse parallax + click spin impulse
      rootGroup.rotation.y =
        pointer.x * 0.85 + elapsed * 0.18 + spinBoostRef.current;
      rootGroup.rotation.x = pointer.y * 0.6 + Math.sin(elapsed * 0.4) * 0.12;

      innerMesh.rotation.x += dt * (0.65 + spinBoostRef.current * 0.4);
      innerMesh.rotation.y += dt * (0.45 + spinBoostRef.current * 0.4);
      outerMesh.rotation.y -= dt * 0.2;
      ring1.rotation.z += dt * 0.35;
      ring2.rotation.x -= dt * 0.25;
      particles.rotation.y = -elapsed * 0.08 - pointer.x * 0.25;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [compact]);

  const handleClick = () => {
    const next = (accentIdxRef.current + 1) % ACCENTS.length;
    accentIdxRef.current = next;
    setAccentIdx(next);
    pulseRef.current = 1;
    spinBoostRef.current += 2.4;
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label="Interactive 3D neural core"
      className={cn("relative select-none cursor-pointer group", className)}
    >
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
