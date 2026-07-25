import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCw, Thermometer, ShieldCheck, Eye, Flame, ChevronRight } from 'lucide-react';

type Cut3DType = 'chicken' | 'steak' | 'salmon' | 'skewer';

interface CutInfo {
  id: Cut3DType;
  name: string;
  tag: string;
  temp: string;
  protein: string;
  fat: string;
  description: string;
  hotspots: { title: string; desc: string; pos: [number, number, number] }[];
}

const CUT_INFOS: Record<Cut3DType, CutInfo> = {
  chicken: {
    id: 'chicken',
    name: 'Farm Fresh Chicken Drumstick',
    tag: '100% Antibiotic & Hormone Free',
    temp: '2.4°C Chilled',
    protein: '28g / 100g',
    fat: '3.5g low-fat',
    description: 'Pasture-raised, hand-trimmed tender drumstick sealed under zero-oxygen vacuum packing.',
    hotspots: [
      { title: 'Tendon Cleaned', desc: 'Pre-trimmed for smooth even cooking', pos: [-1.2, 0.4, 0.5] },
      { title: '0-4°C Vacuum Seal', desc: 'Zero exposure to ambient air', pos: [0.8, -0.3, 0.6] },
      { title: 'Juicy Meat Mass', desc: 'Moist and succulent muscle fibers', pos: [0.2, 0.8, 0.4] }
    ]
  },
  steak: {
    id: 'steak',
    name: 'Prime Grass-Fed Lamb Chop',
    tag: 'Pass-through Pasture Grain Fed',
    temp: '3.1°C Chilled',
    protein: '25g / 100g',
    fat: '7.2g marbled',
    description: 'Tender 100% grass-fed lamb chop cut across the grain for silky tenderness in curries & roasts.',
    hotspots: [
      { title: 'Rich Intramuscular Fat', desc: 'Natural marbling for deep flavor', pos: [0.0, 0.5, 0.7] },
      { title: 'Rib Bone Trimmed', desc: 'Frenched bone edge for clean presentation', pos: [-1.5, -0.6, 0.3] },
      { title: 'Zero Moisture Loss', desc: 'Dry-chilled to lock essential juices', pos: [1.2, 0.2, 0.5] }
    ]
  },
  salmon: {
    id: 'salmon',
    name: 'Wild Salmon Prime Fillet',
    tag: 'Rich in Omega-3 Oils',
    temp: '1.8°C Deep Chilled',
    protein: '22g / 100g',
    fat: '11g Healthy Fats',
    description: 'Ocean-harvested, descaled and deboned sashimi-grade Atlantic salmon fillet with skin-on protection.',
    hotspots: [
      { title: 'Omega-3 Layers', desc: 'Natural fatty striations', pos: [-0.5, 0.6, 0.6] },
      { title: 'Deboned & Scaled', desc: 'Pin-bones 100% removed', pos: [1.0, -0.2, 0.4] },
      { title: 'Crispy Skin Base', desc: 'Retains moisture during pan-searing', pos: [0.3, -0.8, -0.2] }
    ]
  },
  skewer: {
    id: 'skewer',
    name: 'Tandoori Tikka Skewer',
    tag: 'Pre-Marinated Ready-To-Cook',
    temp: '2.9°C Chilled',
    protein: '31g / 100g',
    fat: '4.1g low-fat',
    description: 'Hung curd, Kashmiri chilli & mustard oil marinade infused 12 hours into tender chicken breast cubes.',
    hotspots: [
      { title: '12-Hr Infused Rub', desc: 'Deep spice absorption into core', pos: [-0.8, 0.3, 0.6] },
      { title: 'Stainless Skewer', desc: 'Hygienic prep for clay oven / grill', pos: [0.0, -0.2, 0.8] },
      { title: 'Smokey Crust', desc: 'Char-broil ready coating', pos: [1.1, 0.4, 0.4] }
    ]
  }
};

export const Hero3DCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeCut, setActiveCut] = useState<Cut3DType>('chicken');
  const [activeHotspot, setActiveHotspot] = useState<number | null>(0);
  const [autoRotate, setAutoRotate] = useState(true);

  // References to threejs scene objects
  const sceneRef = useRef<THREE.Scene | null>(null);
  const meshGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    meshGroupRef.current = group;

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const mainSpot = new THREE.SpotLight(0x00ff88, 5, 20, Math.PI / 4, 0.5);
    mainSpot.position.set(5, 5, 5);
    scene.add(mainSpot);

    const redRim = new THREE.PointLight(0xff1133, 4, 15);
    redRim.position.set(-5, -3, 3);
    scene.add(redRim);

    const topWhite = new THREE.DirectionalLight(0xffffff, 2.5);
    topWhite.position.set(0, 6, 4);
    scene.add(topWhite);

    // 3. Cold Vapor Mist Particles (0-4°C Effect)
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleSpeeds: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.5) * 8;
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      particlePos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      particleSpeeds.push(Math.random() * 0.015 + 0.005);
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.07,
      color: 0x55ffaa,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particleGeo, particleMat);
    scene.add(particlesMesh);

    // Mouse Interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging || !group) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      group.rotation.y += deltaX * 0.01;
      group.rotation.x += deltaY * 0.01;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (autoRotate && !isDragging && group) {
        group.rotation.y += 0.008;
        group.position.y = Math.sin(elapsedTime * 1.5) * 0.12;
      }

      // Animate Vapor Mist Upward
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += particleSpeeds[i];
        if (positions[i * 3 + 1] > 4) {
          positions[i * 3 + 1] = -3;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      domEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [autoRotate]);

  // Re-generate mesh shape based on selected cut type
  useEffect(() => {
    const group = meshGroupRef.current;
    if (!group) return;

    // Clear previous children
    while (group.children.length > 0) {
      const child = group.children[0];
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
      group.remove(child);
    }

    // Build specific 3D cut geometry
    if (activeCut === 'chicken') {
      // Drumstick Shape (Bulb + Bone)
      const bulbGeo = new THREE.SphereGeometry(1.2, 32, 32);
      bulbGeo.scale(1.2, 1.0, 1.0);

      const boneGeo = new THREE.CylinderGeometry(0.25, 0.35, 2.5, 16);
      boneGeo.translate(-1.4, -0.4, 0);
      boneGeo.rotateZ(Math.PI / 6);

      const meatMat = new THREE.MeshPhysicalMaterial({
        color: 0xcc2233,
        roughness: 0.2,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        transmission: 0.05
      });

      const boneMat = new THREE.MeshStandardMaterial({
        color: 0xeae5d9,
        roughness: 0.4
      });

      const bulbMesh = new THREE.Mesh(bulbGeo, meatMat);
      const boneMesh = new THREE.Mesh(boneGeo, boneMat);

      group.add(bulbMesh);
      group.add(boneMesh);
    } else if (activeCut === 'steak') {
      // T-Bone / Mutton Chop Shape
      const shape = new THREE.Shape();
      shape.moveTo(-1.8, -1.0);
      shape.bezierCurveTo(-2.0, 0.8, -0.5, 1.8, 1.2, 1.5);
      shape.bezierCurveTo(2.0, 0.8, 1.6, -1.2, 0.2, -1.6);
      shape.bezierCurveTo(-1.0, -1.8, -1.5, -1.5, -1.8, -1.0);

      const extrudeSettings = { depth: 0.7, bevelEnabled: true, bevelSegments: 6, steps: 2, bevelSize: 0.1, bevelThickness: 0.1 };
      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geo.center();

      const steakMat = new THREE.MeshPhysicalMaterial({
        color: 0x880e1b,
        roughness: 0.25,
        metalness: 0.15,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
        reflectivity: 0.8
      });

      const mesh = new THREE.Mesh(geo, steakMat);
      group.add(mesh);
    } else if (activeCut === 'salmon') {
      // Salmon Fillet (Wedge Shape)
      const shape = new THREE.Shape();
      shape.moveTo(-1.8, -0.8);
      shape.lineTo(1.8, -0.8);
      shape.lineTo(1.5, 0.8);
      shape.lineTo(-1.5, 0.8);
      shape.closePath();

      const extrudeSettings = { depth: 0.6, bevelEnabled: true, bevelSegments: 4, bevelThickness: 0.15, bevelSize: 0.1 };
      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geo.center();

      const salmonMat = new THREE.MeshPhysicalMaterial({
        color: 0xff6f59,
        roughness: 0.15,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05
      });

      const mesh = new THREE.Mesh(geo, salmonMat);
      group.add(mesh);
    } else if (activeCut === 'skewer') {
      // Skewer with 3 Tikka Cubes
      const skewerStickGeo = new THREE.CylinderGeometry(0.08, 0.08, 4.5, 12);
      skewerStickGeo.rotateZ(Math.PI / 3);
      const skewerMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.2 });
      const stickMesh = new THREE.Mesh(skewerStickGeo, skewerMat);
      group.add(stickMesh);

      const cubeGeo = new THREE.BoxGeometry(0.9, 0.9, 0.9);
      const tikkaMat = new THREE.MeshPhysicalMaterial({
        color: 0xe65100,
        roughness: 0.3,
        clearcoat: 0.6
      });

      [-1.1, 0, 1.1].forEach((pos) => {
        const cube = new THREE.Mesh(cubeGeo, tikkaMat);
        cube.position.set(pos * 0.8, pos * 0.4, 0);
        cube.rotation.set(Math.random(), Math.random(), Math.random());
        group.add(cube);
      });
    }

    // Reset rotation slightly
    group.rotation.set(0.2, 0.5, 0);
  }, [activeCut]);

  const currentInfo = CUT_INFOS[activeCut];

  return (
    <div className="relative w-full h-[420px] sm:h-[500px] bg-[#050F08] border-2 border-emerald-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between p-4 sm:p-6 group">
      {/* Top Bar Controls */}
      <div className="flex items-center justify-between z-20">
        <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-emerald-800 text-xs text-white">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-bold">3D Meat Cut Inspector</span>
          <span className="text-[10px] text-emerald-400 font-mono">0-4°C Sealed</span>
        </div>

        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`px-3 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
            autoRotate
              ? 'bg-[#0F7B3A] text-white border-emerald-400'
              : 'bg-black/60 text-neutral-400 border-emerald-900 hover:text-white'
          }`}
        >
          <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
          {autoRotate ? 'Auto-Orbit On' : 'Orbit Paused'}
        </button>
      </div>

      {/* Main 3D Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0" />

      {/* Interactive 3D Hotspot Pins Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
        {currentInfo.hotspots.map((hs, idx) => {
          const isActive = activeHotspot === idx;
          return (
            <button
              key={hs.title}
              onClick={() => setActiveHotspot(idx)}
              className={`absolute pointer-events-auto transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                idx === 0
                  ? 'top-20 left-10 sm:left-16'
                  : idx === 1
                  ? 'bottom-24 right-8 sm:right-16'
                  : 'top-1/2 right-12'
              }`}
            >
              <div className={`relative flex items-center justify-center w-8 h-8 rounded-full font-black text-xs transition border ${
                isActive
                  ? 'bg-[#0F7B3A] border-white text-white shadow-lg scale-125'
                  : 'bg-black/80 border-emerald-600 text-emerald-400 hover:scale-110'
              }`}>
                {idx + 1}
                <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-ping pointer-events-none" />
              </div>

              {isActive && (
                <div className="bg-black/90 border border-emerald-600 text-white p-2.5 rounded-2xl shadow-2xl max-w-[180px] text-left animate-fadeIn">
                  <div className="text-xs font-bold text-emerald-300">{hs.title}</div>
                  <div className="text-[10px] text-neutral-300 mt-0.5 leading-tight">{hs.desc}</div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Cut Selector Tabs & Specs Card */}
      <div className="relative z-20 space-y-3">
        {/* Active Cut Details Badge */}
        <div className="bg-black/80 backdrop-blur-md border border-emerald-800 p-3.5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xl">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800">
                {currentInfo.tag}
              </span>
              <span className="text-xs text-neutral-400 font-mono flex items-center gap-1">
                <Thermometer className="w-3 h-3 text-emerald-400" /> {currentInfo.temp}
              </span>
            </div>
            <h3 className="text-sm font-black text-white mt-1">{currentInfo.name}</h3>
            <p className="text-[11px] text-neutral-300 line-clamp-1">{currentInfo.description}</p>
          </div>

          <div className="flex items-center gap-3 border-t sm:border-t-0 sm:border-l border-emerald-900 pt-2 sm:pt-0 sm:pl-4 shrink-0">
            <div>
              <div className="text-[9px] text-neutral-400 uppercase">Protein</div>
              <div className="text-xs font-black text-emerald-400">{currentInfo.protein}</div>
            </div>
            <div>
              <div className="text-[9px] text-neutral-400 uppercase">Fat Ratio</div>
              <div className="text-xs font-black text-amber-300">{currentInfo.fat}</div>
            </div>
          </div>
        </div>

        {/* Cut Type Selection Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'chicken', label: '🍗 Drumstick', name: 'Chicken' },
            { id: 'steak', label: '🥩 Lamb Chop', name: 'Mutton' },
            { id: 'salmon', label: '🐟 Salmon', name: 'Seafood' },
            { id: 'skewer', label: '🍢 Tikka', name: 'Ready-to-Cook' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveCut(item.id as Cut3DType);
                setActiveHotspot(0);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer border ${
                activeCut === item.id
                  ? 'bg-[#0F7B3A] text-white border-emerald-400 shadow-md'
                  : 'bg-black/60 text-neutral-300 border-emerald-950 hover:border-emerald-800 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
