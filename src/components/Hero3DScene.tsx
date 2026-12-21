"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Crisp dark IDE editor on laptop screen for high contrast realism
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 512, 320);

    // Top bar
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, 512, 34);
    ["#f87171", "#fbbf24", "#34d399"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(22 + i * 18, 17, 5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 13px monospace";
    ctx.fillText("caption_vit_gpt2.py  —  portfolio", 90, 21);

    // Syntax lines
    const lines = [
      { color: "#818cf8", text: "from transformers import VisionEncoderDecoderModel" },
      { color: "#c084fc", text: "from peft import LoraConfig, get_peft_model" },
      { color: "#64748b", text: "" },
      { color: "#38bdf8", text: "def generate_caption(image_tensor):" },
      { color: "#e2e8f0", text: '    model = load_lora_adapter("vit-gpt2-flickr30k")' },
      { color: "#34d399", text: '    return model.decode(image_tensor, fp16=True)' },
      { color: "#64748b", text: "" },
      { color: "#fbbf24", text: ">>> SacreBLEU: verified | Fallback: BLIP ready" },
    ];
    ctx.font = "500 13px monospace";
    lines.forEach((line, i) => {
      ctx.fillStyle = "#475569";
      ctx.fillText(String(i + 1).padStart(2, "0"), 18, 68 + i * 26);
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 50, 68 + i * 26);
    });

    // Bottom status bar
    ctx.fillStyle = "#4338ca";
    ctx.fillRect(0, 294, 512, 26);
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 12px sans-serif";
    ctx.fillText("PyTorch · Spring Boot · React · MongoDB", 16, 311);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHoloCardTexture(
  tag: string,
  title: string,
  accent: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 140;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 320, 140);

    ctx.strokeStyle = "#e0e7ff";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 314, 134);

    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 12, 140);

    ctx.fillStyle = accent;
    ctx.font = "700 18px monospace";
    ctx.fillText(tag, 28, 46);

    ctx.fillStyle = "#171717";
    ctx.font = "700 26px system-ui, sans-serif";
    ctx.fillText(title, 28, 92);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Hero3DScene() {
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

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 400;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.2, 1.85, 6.2);
    camera.lookAt(0, 0.45, 0);

    // Studio Lighting Setup
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.2);
    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const indigoRim = new THREE.PointLight(0x4f46e5, 9, 14);
    indigoRim.position.set(-3.2, 2.4, -1.5);
    scene.add(indigoRim);

    const screenGlow = new THREE.PointLight(0x6366f1, 3.5, 4);
    screenGlow.position.set(0, 0.85, 0.9);
    scene.add(screenGlow);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const root = new THREE.Group();
    root.position.y = -0.15;
    scene.add(root);

    // 1. Minimalist Studio Desk Platform
    const deskGeo = track(new THREE.BoxGeometry(3.5, 0.14, 1.9));
    const deskMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xf4f5fa,
        roughness: 0.45,
        metalness: 0.08,
      })
    );
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(0, 0, 0.2);
    desk.receiveShadow = true;
    desk.castShadow = true;
    root.add(desk);

    // Subtle desk edge accent trim
    const trimGeo = track(new THREE.BoxGeometry(3.52, 0.025, 1.92));
    const trimMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x4f46e5,
        roughness: 0.3,
        metalness: 0.35,
      })
    );
    const trim = new THREE.Mesh(trimGeo, trimMat);
    trim.position.set(0, -0.06, 0.2);
    root.add(trim);

    // Soft floating circular base shadow disc
    const shadowDiscGeo = track(new THREE.CylinderGeometry(2.15, 2.15, 0.02, 48));
    const shadowDiscMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x4338ca,
        transparent: true,
        opacity: 0.07,
      })
    );
    const shadowDisc = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
    shadowDisc.position.set(0, -0.65, 0.1);
    root.add(shadowDisc);

    // 2. Stylized 3D Developer Character (Seated behind desk)
    const character = new THREE.Group();
    character.position.set(0, 0.08, -0.45);
    root.add(character);

    // Hoodie Torso
    const torsoGeo = track(new THREE.CapsuleGeometry(0.42, 0.52, 12, 24));
    const hoodieMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x312e81,
        roughness: 0.65,
        metalness: 0.05,
      })
    );
    const torso = new THREE.Mesh(torsoGeo, hoodieMat);
    torso.position.set(0, 0.48, 0);
    torso.scale.set(1.12, 1, 0.85);
    torso.castShadow = true;
    character.add(torso);

    // Head Group (rotates toward mouse)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.15, 0.04);
    character.add(headGroup);

    const skinMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xebc3a6,
        roughness: 0.55,
        metalness: 0.02,
      })
    );
    const headGeo = track(new THREE.SphereGeometry(0.32, 32, 32));
    const head = new THREE.Mesh(headGeo, skinMat);
    head.scale.set(0.96, 1.05, 0.98);
    head.castShadow = true;
    headGroup.add(head);

    // Sculpted Hair Cap
    const hairGeo = track(
      new THREE.SphereGeometry(0.335, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.56)
    );
    const hairMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x171717,
        roughness: 0.6,
        metalness: 0.1,
      })
    );
    const hair = new THREE.Mesh(hairGeo, hairMat);
    hair.position.set(0, 0.04, -0.02);
    hair.rotation.x = -0.22;
    headGroup.add(hair);

    // Stylish Glasses
    const frameMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x171717,
        roughness: 0.3,
        metalness: 0.4,
      })
    );
    const lensMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xdbeafe,
        transparent: true,
        opacity: 0.55,
        roughness: 0.1,
        clearcoat: 1,
      })
    );
    const glassFrameGeo = track(new THREE.BoxGeometry(0.19, 0.11, 0.03));
    const glassLensGeo = track(new THREE.BoxGeometry(0.15, 0.08, 0.035));

    [-0.11, 0.11].forEach((gx) => {
      const f = new THREE.Mesh(glassFrameGeo, frameMat);
      f.position.set(gx, 0.01, 0.3);
      headGroup.add(f);
      const l = new THREE.Mesh(glassLensGeo, lensMat);
      l.position.set(gx, 0.01, 0.305);
      headGroup.add(l);
    });
    const bridgeGeo = track(new THREE.BoxGeometry(0.06, 0.025, 0.03));
    const bridge = new THREE.Mesh(bridgeGeo, frameMat);
    bridge.position.set(0, 0.02, 0.3);
    headGroup.add(bridge);

    // Studio Over-Ear Headphones
    const cupGeo = track(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 24));
    const cupAccentGeo = track(new THREE.TorusGeometry(0.08, 0.016, 12, 24));
    const cupAccentMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        emissive: 0x4f46e5,
        emissiveIntensity: 0.45,
      })
    );
    [-0.32, 0.32].forEach((hx) => {
      const cup = new THREE.Mesh(cupGeo, frameMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(hx, 0.02, 0);
      headGroup.add(cup);

      const ring = new THREE.Mesh(cupAccentGeo, cupAccentMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(hx + (hx > 0 ? 0.036 : -0.036), 0.02, 0);
      headGroup.add(ring);
    });

    const bandGeo = track(
      new THREE.TorusGeometry(0.34, 0.028, 12, 32, Math.PI)
    );
    const band = new THREE.Mesh(bandGeo, frameMat);
    band.position.set(0, 0.04, 0);
    headGroup.add(band);

    // Articulated Arms & Typing Hands
    const armGeo = track(new THREE.CapsuleGeometry(0.095, 0.42, 8, 16));
    const handGeo = track(new THREE.SphereGeometry(0.085, 16, 16));

    const leftArm = new THREE.Mesh(armGeo, hoodieMat);
    leftArm.position.set(-0.44, 0.46, 0.34);
    leftArm.rotation.x = Math.PI * 0.36;
    leftArm.rotation.z = -0.22;
    character.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, hoodieMat);
    rightArm.position.set(0.44, 0.46, 0.34);
    rightArm.rotation.x = Math.PI * 0.36;
    rightArm.rotation.z = 0.22;
    character.add(rightArm);

    const leftHand = new THREE.Mesh(handGeo, skinMat);
    leftHand.position.set(-0.24, 0.14, 0.72);
    character.add(leftHand);

    const rightHand = new THREE.Mesh(handGeo, skinMat);
    rightHand.position.set(0.24, 0.14, 0.72);
    character.add(rightHand);

    // 3. Sleek Metallic Open Laptop
    const laptop = new THREE.Group();
    laptop.position.set(0, 0.085, 0.42);
    root.add(laptop);

    const metalMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd4d4d8,
        roughness: 0.25,
        metalness: 0.75,
      })
    );
    const baseGeo = track(new THREE.BoxGeometry(1.18, 0.035, 0.78));
    const laptopBase = new THREE.Mesh(baseGeo, metalMat);
    laptopBase.castShadow = true;
    laptop.add(laptopBase);

    // Keyboard pad
    const kbGeo = track(new THREE.BoxGeometry(0.95, 0.01, 0.42));
    const kbMat = track(new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    const kb = new THREE.Mesh(kbGeo, kbMat);
    kb.position.set(0, 0.02, -0.05);
    laptop.add(kb);

    // Tilted Screen Lid (angled slightly toward viewer/developer)
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.02, -0.37);
    lidPivot.rotation.x = -0.28;
    laptop.add(lidPivot);

    const lidGeo = track(new THREE.BoxGeometry(1.18, 0.74, 0.03));
    const lid = new THREE.Mesh(lidGeo, metalMat);
    lid.position.set(0, 0.37, 0);
    lid.castShadow = true;
    lidPivot.add(lid);

    const screenTex = track(createLaptopScreenTexture());
    const screenGeo = track(new THREE.PlaneGeometry(1.1, 0.66));
    const screenMat = track(
      new THREE.MeshBasicMaterial({
        map: screenTex,
      })
    );
    const screenFront = new THREE.Mesh(screenGeo, screenMat);
    screenFront.position.set(0, 0.37, 0.017);
    lidPivot.add(screenFront);

    // Glowing lid emblem facing viewer
    const emblemGeo = track(new THREE.SphereGeometry(0.05, 16, 16));
    const emblemMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x4f46e5,
        emissive: 0x6366f1,
        emissiveIntensity: 0.9,
      })
    );
    const emblem = new THREE.Mesh(emblemGeo, emblemMat);
    emblem.scale.set(1, 1, 0.3);
    emblem.position.set(0, 0.37, -0.018);
    lidPivot.add(emblem);

    // 4. Desk Props: Ceramic Mug + Accent Lamp
    const mugGroup = new THREE.Group();
    mugGroup.position.set(1.12, 0.17, 0.42);
    root.add(mugGroup);

    const mugGeo = track(new THREE.CylinderGeometry(0.11, 0.095, 0.2, 24));
    const mugMat = track(
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })
    );
    const mug = new THREE.Mesh(mugGeo, mugMat);
    mug.castShadow = true;
    mugGroup.add(mug);

    const bandMugGeo = track(new THREE.CylinderGeometry(0.113, 0.105, 0.08, 24));
    const bandMug = new THREE.Mesh(bandMugGeo, trimMat);
    mugGroup.add(bandMug);

    // 5. Floating Holographic Tech Cards
    const holoSpecs = [
      {
        tag: "AI / VISION",
        title: "ViT-GPT2 · LoRA",
        accent: "#4f46e5",
        pos: new THREE.Vector3(-1.42, 1.38, 0.1),
        rotY: 0.32,
      },
      {
        tag: "FULL-STACK",
        title: "React · Spring Boot",
        accent: "#4338ca",
        pos: new THREE.Vector3(1.45, 1.32, 0.15),
        rotY: -0.34,
      },
      {
        tag: "DATA & BI",
        title: "Pandas · Tableau",
        accent: "#7c3aed",
        pos: new THREE.Vector3(1.28, 0.72, 0.72),
        rotY: -0.25,
      },
    ];

    const holoMeshes: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
    const cardGeo = track(new THREE.BoxGeometry(0.88, 0.38, 0.025));

    holoSpecs.forEach((spec, idx) => {
      const tex = track(createHoloCardTexture(spec.tag, spec.title, spec.accent));
      const mat = track(
        new THREE.MeshPhysicalMaterial({
          map: tex,
          roughness: 0.2,
          clearcoat: 0.8,
        })
      );
      const mesh = new THREE.Mesh(cardGeo, mat);
      mesh.position.copy(spec.pos);
      mesh.rotation.y = spec.rotY;
      mesh.castShadow = true;
      root.add(mesh);
      holoMeshes.push({ mesh, baseY: spec.pos.y, phase: idx * 1.4 });
    });

    // Pointer tracking
    let targetRotY = 0;
    let targetRotX = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = Math.max(-1, Math.min(1, nx)) * 0.28;
      targetRotX = Math.max(-1, Math.min(1, ny)) * 0.12;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      const t = (performance.now() - startTime) * 0.001;
      if (!prefersReducedMotion) {
        root.rotation.y += (targetRotY - root.rotation.y) * 0.06;
        root.rotation.x += (targetRotX - root.rotation.x) * 0.06;

        // Subtle head tracking & breathing
        headGroup.rotation.y += (targetRotY * 0.9 - headGroup.rotation.y) * 0.08;
        headGroup.rotation.x += (targetRotX * 0.7 - headGroup.rotation.x) * 0.08;
        character.position.y = 0.08 + Math.sin(t * 2.1) * 0.012;

        // Realistic gentle typing motion
        leftHand.position.y = 0.14 + Math.abs(Math.sin(t * 7.5)) * 0.025;
        rightHand.position.y = 0.14 + Math.abs(Math.cos(t * 7.5)) * 0.025;

        // Floating holographic UI cards
        for (const h of holoMeshes) {
          h.mesh.position.y = h.baseY + Math.sin(t * 1.6 + h.phase) * 0.065;
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="flex h-[300px] w-full items-center justify-center sm:h-[360px]">
        <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-violet-100 p-8 shadow-lg">
          <p className="font-mono text-sm font-bold text-indigo-700">
            R. Praveen Prakash · Full-Stack &amp; AI/ML
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[300px] w-full items-center justify-center sm:h-[360px] lg:h-[395px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-indigo-400/20 via-violet-400/18 to-sky-300/20 blur-3xl sm:h-72 sm:w-72"
      />
      <div
        ref={mountRef}
        aria-label="Interactive 3D developer workstation"
        className="relative h-full w-full cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
