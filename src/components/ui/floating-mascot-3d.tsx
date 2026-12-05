"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const MASCOT_THEMES = [
  {
    body: 0xffd54f,
    emissive: 0xff9800,
    wing: 0xffca28,
    visor: 0x161822,
    accent: 0x38cdfa,
    beak: 0xff6b3d,
  },
  {
    body: 0x38cdfa,
    emissive: 0x0284c7,
    wing: 0x67e8f9,
    visor: 0x0b1624,
    accent: 0xffd54f,
    beak: 0xfc626a,
  },
  {
    body: 0xfc626a,
    emissive: 0xd9264e,
    wing: 0xfe7d84,
    visor: 0x220c14,
    accent: 0x38cdfa,
    beak: 0xf6ba53,
  },
  {
    body: 0x43d6a0,
    emissive: 0x059669,
    wing: 0x6ee7b7,
    visor: 0x0a1e18,
    accent: 0xf6ba53,
    beak: 0xff6b3d,
  },
  {
    body: 0xa855f7,
    emissive: 0x7e22ce,
    wing: 0xc084fc,
    visor: 0x190d29,
    accent: 0x43d6a0,
    beak: 0xf6ba53,
  },
  {
    body: 0xf8fafc,
    emissive: 0x64748b,
    wing: 0xe2e8f0,
    visor: 0x111827,
    accent: 0xfc626a,
    beak: 0xff6b3d,
  },
];

export default function FloatingMascot3D() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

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

    const updateSize = () => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    updateSize();
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.pointerEvents = "none";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.z = 14;

    const screenToWorld = (sx: number, sy: number) => {
      const vFov = (camera.fov * Math.PI) / 180;
      const worldH = 2 * Math.tan(vFov / 2) * camera.position.z;
      const worldW = worldH * camera.aspect;
      const x = (sx / Math.max(window.innerWidth, 1) - 0.5) * worldW;
      const y = (0.5 - sy / Math.max(window.innerHeight, 1)) * worldH;
      return { x, y };
    };

    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(4, 6, 9);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(MASCOT_THEMES[0].body, 1.0);
    fillLight.position.set(-5, -2, 6);
    scene.add(fillLight);

    const mascot = new THREE.Group();
    const baseScale = 0.68;
    mascot.scale.setScalar(baseScale);
    scene.add(mascot);

    const headGroup = new THREE.Group();
    mascot.add(headGroup);

    const initial = MASCOT_THEMES[0];

    const bodyGeo = new THREE.SphereGeometry(0.92, 32, 32);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: initial.body,
      emissive: initial.emissive,
      emissiveIntensity: 0.42,
      roughness: 0.3,
      metalness: 0.15,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.scale.set(1, 0.96, 0.94);
    headGroup.add(bodyMesh);

    const visorGeo = new THREE.SphereGeometry(0.68, 28, 24);
    const visorMat = new THREE.MeshStandardMaterial({
      color: initial.visor,
      roughness: 0.2,
      metalness: 0.6,
    });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.08, 0.45);
    visorMesh.scale.set(1.02, 0.62, 0.56);
    headGroup.add(visorMesh);

    const eyeGeo = new THREE.SphereGeometry(0.145, 18, 18);
    const eyeMat = new THREE.MeshStandardMaterial({
      color: initial.accent,
      emissive: initial.accent,
      emissiveIntensity: 2.0,
      roughness: 0.1,
    });

    const eyesGroup = new THREE.Group();
    eyesGroup.position.set(0, 0.12, 0.84);
    headGroup.add(eyesGroup);

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.26, 0, 0);
    leftEye.scale.set(0.95, 1.25, 0.6);
    eyesGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.26, 0, 0);
    rightEye.scale.set(0.95, 1.25, 0.6);
    eyesGroup.add(rightEye);

    const beakGeo = new THREE.SphereGeometry(0.24, 20, 16);
    const beakMat = new THREE.MeshStandardMaterial({
      color: initial.beak,
      emissive: initial.beak,
      emissiveIntensity: 0.3,
      roughness: 0.3,
      metalness: 0.1,
    });
    const beakMesh = new THREE.Mesh(beakGeo, beakMat);
    beakMesh.scale.set(1.25, 0.52, 0.95);
    beakMesh.position.set(0, -0.16, 0.92);
    headGroup.add(beakMesh);

    const wingGeo = new THREE.SphereGeometry(0.28, 18, 18);
    const wingMat = new THREE.MeshStandardMaterial({
      color: initial.wing,
      emissive: initial.emissive,
      emissiveIntensity: 0.38,
      roughness: 0.3,
      metalness: 0.15,
    });
    const leftWing = new THREE.Mesh(wingGeo, wingMat);
    leftWing.scale.set(0.42, 0.85, 0.72);
    leftWing.position.set(-1.02, -0.1, 0.05);
    leftWing.rotation.z = 0.28;
    mascot.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeo, wingMat);
    rightWing.scale.set(0.42, 0.85, 0.72);
    rightWing.position.set(1.02, -0.1, 0.05);
    rightWing.rotation.z = -0.28;
    mascot.add(rightWing);

    const haloGeo = new THREE.TorusGeometry(0.56, 0.055, 14, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: initial.body,
      transparent: true,
      opacity: 0.95,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.x = Math.PI / 2.2;
    haloMesh.position.set(0, 1.22, 0);
    mascot.add(haloMesh);

    const sparkCount = 18;
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkVelocities: THREE.Vector3[] = [];
    for (let i = 0; i < sparkCount; i++) {
      sparkVelocities.push(new THREE.Vector3());
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(sparkPositions, 3)
    );
    const sparkMat = new THREE.PointsMaterial({
      color: initial.body,
      size: 0.2,
      transparent: true,
      opacity: 0,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    mascot.add(sparks);

    const raycaster = new THREE.Raycaster();
    const ndcPointer = new THREE.Vector2();
    const projVec = new THREE.Vector3();
    const hitMeshes = [
      bodyMesh,
      visorMesh,
      leftEye,
      rightEye,
      beakMesh,
      leftWing,
      rightWing,
      haloMesh,
    ];

    let pointerX = window.innerWidth * 0.78;
    let pointerY = window.innerHeight * 0.65;
    let mascotPxX = window.innerWidth * 0.85;
    let mascotPxY = window.innerHeight * 0.72;
    let velX = 0;
    let velY = 0;
    let themeIdx = 0;
    let slapSpin = 0;
    let slapSquash = 0;
    let blinkTimer = 0;
    let sparkLife = 0;
    let lastSlapAt = 0;
    let scrollImpulse = 0;
    let lastScrollY = window.scrollY;

    const triggerSlap = (hitDx: number, hitDy: number) => {
      const now = performance.now();
      if (now - lastSlapAt < 180) return;
      lastSlapAt = now;

      themeIdx = (themeIdx + 1) % MASCOT_THEMES.length;
      const t = MASCOT_THEMES[themeIdx];

      bodyMat.color.setHex(t.body);
      bodyMat.emissive.setHex(t.emissive);
      bodyMat.needsUpdate = true;

      wingMat.color.setHex(t.wing);
      wingMat.emissive.setHex(t.emissive);
      wingMat.needsUpdate = true;

      visorMat.color.setHex(t.visor);
      visorMat.needsUpdate = true;

      eyeMat.color.setHex(t.accent);
      eyeMat.emissive.setHex(t.accent);
      eyeMat.needsUpdate = true;

      haloMat.color.setHex(t.body);
      haloMat.needsUpdate = true;

      fillLight.color.setHex(t.body);

      beakMat.color.setHex(t.beak);
      beakMat.emissive.setHex(t.beak);
      beakMat.needsUpdate = true;

      sparkMat.color.setHex(t.body);

      const len = Math.max(Math.hypot(hitDx, hitDy), 1);
      velX += (hitDx / len) * 20;
      velY += (hitDy / len) * 14 - 8;
      slapSpin = (hitDx >= 0 ? 1 : -1) * Math.PI * 2.5;
      slapSquash = 1;
      blinkTimer = 1;
      sparkLife = 1;

      for (let i = 0; i < sparkCount; i++) {
        const angle = (i / sparkCount) * Math.PI * 2 + Math.random() * 0.3;
        const speed = 0.07 + Math.random() * 0.09;
        sparkPositions[i * 3] = 0;
        sparkPositions[i * 3 + 1] = 0;
        sparkPositions[i * 3 + 2] = 0;
        sparkVelocities[i].set(
          Math.cos(angle) * speed,
          Math.sin(angle) * speed + 0.03,
          (Math.random() - 0.5) * 0.06
        );
      }
      sparkGeo.attributes.position.needsUpdate = true;
    };

    const getRenderedMascotScreenPos = () => {
      projVec.copy(mascot.position).project(camera);
      const sx = ((projVec.x + 1) * 0.5) * window.innerWidth;
      const sy = ((1 - projVec.y) * 0.5) * window.innerHeight;
      return { sx, sy };
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onPointerDown = (e: PointerEvent) => {
      ndcPointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      ndcPointer.y = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
      raycaster.setFromCamera(ndcPointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);

      const { sx, sy } = getRenderedMascotScreenPos();
      const dist = Math.hypot(e.clientX - sx, e.clientY - sy);

      // Resting offset is ~112px away, so <72px or a direct ray hit strictly means clicking the mascot
      if (hits.length > 0 || dist < 72) {
        triggerSlap(sx - e.clientX, sy - e.clientY);
      }
    };

    const onScroll = () => {
      const sy = window.scrollY;
      const delta = sy - lastScrollY;
      lastScrollY = sy;
      scrollImpulse = Math.max(-18, Math.min(18, scrollImpulse + delta * 0.15));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      updateSize();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const isSmallScreen = window.innerWidth < 768;
      const distCursorToMascot = Math.hypot(
        pointerX - mascotPxX,
        pointerY - mascotPxY
      );

      // Pause fleeing when cursor approaches the mascot so clicking it is effortless
      const hoverLock = !isSmallScreen && distCursorToMascot < 72;

      const targetX = isSmallScreen
        ? window.innerWidth - 62
        : hoverLock
          ? mascotPxX
          : Math.min(window.innerWidth - 60, Math.max(60, pointerX + 86));
      const targetY = isSmallScreen
        ? window.innerHeight - 72
        : hoverLock
          ? mascotPxY
          : Math.min(window.innerHeight - 60, Math.max(82, pointerY + 72));

      const dx = targetX - mascotPxX;
      const dy = targetY - mascotPxY;
      velX = velX * 0.8 + dx * 0.045;
      velY = velY * 0.8 + dy * 0.045;
      mascotPxX += velX;
      mascotPxY += velY;

      scrollImpulse *= 0.9;
      slapSquash *= 0.86;

      const worldPos = screenToWorld(mascotPxX, mascotPxY + scrollImpulse);
      const hoverBob = Math.sin(elapsed * 2.8) * 0.12;
      mascot.position.set(worldPos.x, worldPos.y + hoverBob, 0);

      const sx = baseScale * (1 + slapSquash * 0.34);
      const sy = baseScale * (1 - slapSquash * 0.25);
      const sz = baseScale * (1 + slapSquash * 0.22);
      mascot.scale.set(sx, sy, sz);

      const lookDx = (pointerX - mascotPxX) / 140;
      const lookDy = (pointerY - mascotPxY) / 140;
      const clampedYaw = Math.max(-0.75, Math.min(0.75, lookDx));
      const clampedPitch = Math.max(-0.55, Math.min(0.55, lookDy));

      slapSpin *= 0.88;
      headGroup.rotation.y +=
        (clampedYaw - headGroup.rotation.y) * 0.18 + slapSpin * 0.14;
      headGroup.rotation.x += (clampedPitch - headGroup.rotation.x) * 0.18;

      eyesGroup.position.x = clampedYaw * 0.15;
      eyesGroup.position.y = 0.12 - clampedPitch * 0.13;

      blinkTimer *= 0.82;
      const idleBlink = Math.sin(elapsed * 1.1) > 0.992 ? 0.15 : 1;
      const eyeY = Math.max(0.15, (1 - blinkTimer * 0.85) * 1.25 * idleBlink);
      leftEye.scale.y = eyeY;
      rightEye.scale.y = eyeY;

      mascot.rotation.z += (-velX * 0.025 - mascot.rotation.z) * 0.12;
      leftWing.rotation.x = Math.sin(elapsed * 5.2) * 0.25;
      rightWing.rotation.x = -Math.sin(elapsed * 5.2) * 0.25;

      haloMesh.rotation.z = elapsed * 1.6;
      haloMesh.position.y = 1.2 + Math.sin(elapsed * 3.2) * 0.05;

      if (sparkLife > 0.02) {
        sparkLife *= 0.91;
        sparkMat.opacity = sparkLife;
        for (let i = 0; i < sparkCount; i++) {
          sparkPositions[i * 3] += sparkVelocities[i].x;
          sparkPositions[i * 3 + 1] += sparkVelocities[i].y;
          sparkPositions[i * 3 + 2] += sparkVelocities[i].z;
        }
        sparkGeo.attributes.position.needsUpdate = true;
      } else {
        sparkMat.opacity = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      bodyGeo.dispose();
      bodyMat.dispose();
      visorGeo.dispose();
      visorMat.dispose();
      eyeGeo.dispose();
      eyeMat.dispose();
      beakGeo.dispose();
      beakMat.dispose();
      wingGeo.dispose();
      wingMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="mascot-canvas-host fixed inset-0 z-40 pointer-events-none"
    />
  );
}
