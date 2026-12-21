"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type SphereItem = {
  label: string;
  tag: string;
  accent: string;
  glyph: string;
};

const TECH_SPHERES: SphereItem[] = [
  { label: "Python", tag: "LANG", accent: "#3776AB", glyph: "PY" },
  { label: "Java", tag: "LANG", accent: "#EA580C", glyph: "JV" },
  { label: "JavaScript", tag: "LANG", accent: "#CA8A04", glyph: "JS" },
  { label: "React", tag: "UI", accent: "#0284C7", glyph: "⚛" },
  { label: "Spring Boot", tag: "API", accent: "#16A34A", glyph: "SB" },
  { label: "Flask", tag: "WEB", accent: "#171717", glyph: "FL" },
  { label: "PyTorch", tag: "AI", accent: "#DC2626", glyph: "PT" },
  { label: "Hugging Face", tag: "NLP", accent: "#D97706", glyph: "HF" },
  { label: "MongoDB", tag: "DB", accent: "#15803D", glyph: "MG" },
  { label: "MySQL", tag: "SQL", accent: "#0369A1", glyph: "MY" },
  { label: "Pandas", tag: "DATA", accent: "#4338CA", glyph: "PD" },
  { label: "Tableau", tag: "BI", accent: "#4F46E5", glyph: "TB" },
  { label: "Git", tag: "VCS", accent: "#EA580C", glyph: "GT" },
  { label: "REST APIs", tag: "SYS", accent: "#6D28D9", glyph: "API" },
];

function createStudioSphereTexture(item: SphereItem): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // High-craft studio ceramic sphere base
    const grad = ctx.createRadialGradient(
      size * 0.32,
      size * 0.28,
      16,
      size * 0.5,
      size * 0.5,
      size * 0.68
    );
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.65, "#f5f7fc");
    grad.addColorStop(1, "#e2e7f4");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle equators
    ctx.fillStyle = `${item.accent}18`;
    ctx.fillRect(0, size * 0.48, size, 16);

    // Crisp colored icon medallion
    ctx.beginPath();
    ctx.arc(size / 2, size / 2 - 42, 46, 0, Math.PI * 2);
    ctx.fillStyle = item.accent;
    ctx.fill();

    // Inner specular highlight ring
    ctx.beginPath();
    ctx.arc(size / 2, size / 2 - 42, 46, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Glyph text inside medallion
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 34px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.glyph, size / 2, size / 2 - 40);

    // Tech label
    ctx.fillStyle = "#171717";
    ctx.font = "800 40px system-ui, -apple-system, sans-serif";
    ctx.fillText(item.label, size / 2, size / 2 + 38);

    // Micro category tag
    ctx.fillStyle = "#64748b";
    ctx.font = "700 20px monospace";
    ctx.fillText(item.tag, size / 2, size / 2 + 78);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function TechSpheres3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      const frame = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(frame);
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 340;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 10.2);

    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.7);
    dirLight.position.set(5, 7, 8);
    scene.add(dirLight);

    const indigoLight = new THREE.PointLight(0x6366f1, 11, 26);
    indigoLight.position.set(-6, -3, 6);
    scene.add(indigoLight);

    const spheres: {
      mesh: THREE.Mesh;
      vel: THREE.Vector3;
      radius: number;
      texture: THREE.CanvasTexture;
      material: THREE.MeshPhysicalMaterial;
    }[] = [];

    const baseGeo = new THREE.SphereGeometry(1, 36, 36);

    TECH_SPHERES.forEach((item, idx) => {
      const radius = idx < 5 ? 0.88 : 0.75;
      const texture = createStudioSphereTexture(item);
      const material = new THREE.MeshPhysicalMaterial({
        map: texture,
        roughness: 0.18,
        metalness: 0.06,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      });
      const mesh = new THREE.Mesh(baseGeo, material);
      mesh.scale.setScalar(radius);

      const angle = (idx / TECH_SPHERES.length) * Math.PI * 2;
      const spreadX = Math.cos(angle) * (2.3 + (idx % 3) * 1.15);
      const spreadY = Math.sin(angle) * (1.1 + (idx % 2) * 0.65);
      const spreadZ = ((idx % 3) - 1) * 0.95;
      mesh.position.set(spreadX, spreadY, spreadZ);
      mesh.rotation.y = -Math.PI / 2;

      scene.add(mesh);
      spheres.push({
        mesh,
        vel: new THREE.Vector3(
          Math.sin(idx * 1.7) * 0.011,
          Math.cos(idx * 2.3) * 0.011,
          Math.sin(idx * 0.9) * 0.007
        ),
        radius,
        texture,
        material,
      });
    });

    const pointer = new THREE.Vector2(99, 99);
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onPointerLeave = () => pointer.set(99, 99);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const boundX = 4.7;
    const boundY = 1.75;
    const boundZ = 1.4;

    const animate = () => {
      if (!prefersReducedMotion) {
        const pointerWorld = new THREE.Vector3(
          pointer.x * 5.2,
          pointer.y * 2.3,
          0
        );
        const now = performance.now();

        for (let i = 0; i < spheres.length; i++) {
          const a = spheres[i];
          a.vel.x += -a.mesh.position.x * 0.00055;
          a.vel.y += -a.mesh.position.y * 0.00085;
          a.vel.z += -a.mesh.position.z * 0.00085;

          const dxP = a.mesh.position.x - pointerWorld.x;
          const dyP = a.mesh.position.y - pointerWorld.y;
          const distP = Math.hypot(dxP, dyP);
          if (distP < 2.0 && distP > 0.001) {
            const push = (2.0 - distP) * 0.006;
            a.vel.x += (dxP / distP) * push;
            a.vel.y += (dyP / distP) * push;
          }

          for (let j = i + 1; j < spheres.length; j++) {
            const b = spheres[j];
            const diff = new THREE.Vector3().subVectors(
              a.mesh.position,
              b.mesh.position
            );
            const dist = diff.length();
            const minDist = a.radius + b.radius + 0.14;
            if (dist < minDist && dist > 0.0001) {
              const overlap = (minDist - dist) * 0.5;
              diff.normalize();
              a.mesh.position.addScaledVector(diff, overlap);
              b.mesh.position.addScaledVector(diff, -overlap);
              a.vel.addScaledVector(diff, 0.008);
              b.vel.addScaledVector(diff, -0.008);
            }
          }

          a.vel.multiplyScalar(0.985);
          a.mesh.position.add(a.vel);

          a.mesh.position.x = THREE.MathUtils.clamp(a.mesh.position.x, -boundX, boundX);
          a.mesh.position.y = THREE.MathUtils.clamp(a.mesh.position.y, -boundY, boundY);
          a.mesh.position.z = THREE.MathUtils.clamp(a.mesh.position.z, -boundZ, boundZ);

          a.mesh.rotation.y = -Math.PI / 2 + Math.sin(now * 0.00055 + i) * 0.2;
          a.mesh.rotation.x = Math.cos(now * 0.00045 + i) * 0.1;
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      baseGeo.dispose();
      for (const s of spheres) {
        s.texture.dispose();
        s.material.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 py-8">
        {TECH_SPHERES.map((item) => (
          <span
            key={item.label}
            className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-[#171717] shadow-xs"
          >
            {item.label}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D tech stack spheres"
      className="relative h-[280px] w-full cursor-pointer sm:h-[320px] lg:h-[350px]"
    />
  );
}
