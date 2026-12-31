'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Sparkles,
  ShieldCheck,
  Building2,
  AlertTriangle,
  Search,
  Bug,
  Phone,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { ScrollDots } from '@/components/ScrollDots';
import { QuoteModal } from '@/components/QuoteModal';
import { FloatingActions } from '@/components/FloatingActions';
import { MipTimeline } from '@/components/interactive/MipTimeline';
import { RodentsRiskInspector } from '@/components/interactive/RodentsRiskInspector';
import { InsectsMatrix } from '@/components/interactive/InsectsMatrix';
import { BirdsShowcase } from '@/components/interactive/BirdsShowcase';
import { TermitesRadar } from '@/components/interactive/TermitesRadar';
import { SanitizationShowcase } from '@/components/interactive/SanitizationShowcase';
import { ServicesDivider } from '@/components/interactive/ServicesDivider';
import { BudgetCalculator } from '@/components/interactive/BudgetCalculator';
import { AboutSanivex } from '@/components/interactive/AboutSanivex';
import { Footer } from '@/components/Footer';
import { INSTAGRAM, FACEBOOK, LINKEDIN, WHATSAPP_BASE } from '@/lib/links';

// Azul institucional Sanivex
const SANIVEX_BLUE = 0x0a3871;

export default function Home() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Manejo Integrado de Plagas (MIP)');
  const [selectedDetails, setSelectedDetails] = useState('');
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isPlayingRef = useRef(true);

  // 3D Sanivex emblem (Split Hero en desktop >= 1024px / fondo medio-recortado a la derecha en móvil)
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const getPixelRatio = () =>
      window.innerWidth < 1024
        ? Math.min(window.devicePixelRatio, 1.5)
        : Math.min(window.devicePixelRatio, 2);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0.8, 21);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(getPixelRatio());
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Soft studio reflections (environment map)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    // Lighting (cool rim + key light + moving highlight)
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const keyLight = new THREE.DirectionalLight(0xe2e8f0, 2.6);
    keyLight.position.set(12, 16, 18);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x94a3b8, 3.5, 34);
    rimLight.position.set(-16, -10, -12);
    scene.add(rimLight);

    const cyanBack = new THREE.PointLight(0x61dafb, 2.2, 28);
    cyanBack.position.set(0, -12, -8);
    scene.add(cyanBack);

    // Traveling highlight that sweeps across the surface
    const sweepLight = new THREE.PointLight(0xffffff, 40, 26, 1.6);
    scene.add(sweepLight);

    // ---------------------------------------------------------------
    // Emblem geometry (faithful to official logo)
    // ---------------------------------------------------------------
    const emblem = new THREE.Group();
    emblem.rotation.z = (8 * Math.PI) / 180;
    scene.add(emblem);

    const blueMat = new THREE.MeshPhysicalMaterial({
      color: SANIVEX_BLUE,
      metalness: 0.55,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
      emissive: SANIVEX_BLUE,
      emissiveIntensity: 0.2,
    });

    const buildHalfShape = (side: 1 | -1) => {
      const x = (v: number) => v * side;
      const s = new THREE.Shape();

      s.moveTo(x(-3.2), 3.6);
      s.lineTo(x(-0.3), 0.75);
      s.bezierCurveTo(x(-0.16), 0.5, x(-0.06), 0.26, x(-0.06), 0);
      s.bezierCurveTo(x(-0.06), -0.26, x(-0.16), -0.5, x(-0.3), -0.75);
      s.lineTo(x(-3.2), -3.6);
      s.lineTo(x(-3.2), -1.85);
      s.bezierCurveTo(x(-3.2), -1.2, x(-2.66), -0.67, x(-2.0), -0.67);
      s.lineTo(x(-0.68), -0.67);
      s.bezierCurveTo(x(-0.42), -0.67, x(-0.19), -0.38, x(-0.19), 0);
      s.bezierCurveTo(x(-0.19), 0.38, x(-0.42), 0.67, x(-0.68), 0.67);
      s.lineTo(x(-2.0), 0.67);
      s.bezierCurveTo(x(-2.66), 0.67, x(-3.2), 1.2, x(-3.2), 1.85);
      s.lineTo(x(-3.2), 3.6);

      return s;
    };

    const extrude: THREE.ExtrudeGeometryOptions = {
      depth: 0.4,
      curveSegments: 48,
      bevelEnabled: true,
      bevelSegments: 10,
      bevelThickness: 0.1,
      bevelSize: 0.035,
      bevelOffset: 0,
    };

    const leftGeo = new THREE.ExtrudeGeometry(buildHalfShape(1), extrude);
    leftGeo.translate(0, 0, -extrude.depth! / 2);
    leftGeo.computeVertexNormals();

    const rightGeo = new THREE.ExtrudeGeometry(buildHalfShape(-1), extrude);
    rightGeo.translate(0, 0, -extrude.depth! / 2);
    rightGeo.computeVertexNormals();

    // Pest images inside emblem (subtle macro photography)
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 2048;
    texCanvas.height = 2304;
    const tctx = texCanvas.getContext('2d')!;

    const hexBlue = '#0a3871';
    const paintBase = () => {
      tctx.globalAlpha = 1;
      tctx.filter = 'none';
      tctx.fillStyle = hexBlue;
      tctx.fillRect(0, 0, texCanvas.width, texCanvas.height);
    };
    paintBase();

    const pestTexture = new THREE.CanvasTexture(texCanvas);
    pestTexture.colorSpace = THREE.SRGBColorSpace;
    pestTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    pestTexture.repeat.set(1 / 6.4, 1 / 7.2);
    pestTexture.offset.set(0.5, 0.5);

    const pestSources = [
      {
        src: '/images/pests/rata_studio.jpg',
        col: 0,
        row: 0,
        fx: 0.52,
        fy: 0.04,
        fw: 0.48,
        fh: 0.94,
        mirrorX: false,
      },
      {
        src: '/images/pests/paloma_studio.jpg',
        col: 1,
        row: 0,
        fx: 0.53,
        fy: 0.02,
        fw: 0.47,
        fh: 0.98,
        mirrorX: false,
      },
      {
        src: '/images/pests/cucaracha_studio.jpg',
        col: 0,
        row: 1,
        fx: 0.0,
        fy: 0.0,
        fw: 0.5,
        fh: 0.98,
        mirrorX: false,
      },
      {
        src: '/images/pests/plagas_trio.jpg',
        col: 1,
        row: 1,
        fx: 0.0,
        fy: 0.0,
        fw: 0.35,
        fh: 0.48,
        mirrorX: true,
      },
    ];

    let disposed = false;
    const loaded: { img: HTMLImageElement; cfg: (typeof pestSources)[number] }[] = [];

    const repaint = () => {
      paintBase();
      const qw = texCanvas.width / 2;
      const qh = texCanvas.height / 2;

      loaded.forEach(({ img, cfg }) => {
        const sx = cfg.fx * img.naturalWidth;
        const sy = cfg.fy * img.naturalHeight;
        const sw = cfg.fw * img.naturalWidth;
        const sh = cfg.fh * img.naturalHeight;

        tctx.save();
        const dx = cfg.col * qw;
        const dy = cfg.row * qh;

        if (cfg.mirrorX) {
          tctx.translate(dx + qw, dy);
          tctx.scale(-1, 1);
        } else {
          tctx.translate(dx, dy);
        }

        // Studio macro photography clarity with subtle atmospheric integration
        tctx.filter = 'contrast(1.15) saturate(1.1)';
        tctx.globalAlpha = 0.65;
        tctx.drawImage(img, sx, sy, sw, sh, 0, 0, qw, qh);
        tctx.restore();
      });

      // Royal blue wash so corporate Sanivex color remains cohesive
      tctx.save();
      tctx.globalAlpha = 0.22;
      tctx.filter = 'none';
      tctx.fillStyle = hexBlue;
      tctx.fillRect(0, 0, texCanvas.width, texCanvas.height);
      tctx.restore();

      pestTexture.needsUpdate = true;
    };

    pestSources.forEach((cfg) => {
      const img = new window.Image();
      img.onload = () => {
        if (disposed) return;
        loaded.push({ img, cfg });
        repaint();
      };
      img.src = cfg.src;
    });

    const capMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: pestTexture,
      metalness: 0.4,
      roughness: 0.24,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.1,
      emissive: 0xffffff,
      emissiveMap: pestTexture,
      emissiveIntensity: 0.35,
    });

    const wingMaterials = [capMat, blueMat];
    const leftWing = new THREE.Mesh(leftGeo, wingMaterials);
    const rightWing = new THREE.Mesh(rightGeo, wingMaterials);

    const headGeo = new THREE.SphereGeometry(1.0, 96, 96);
    const head = new THREE.Mesh(headGeo, blueMat);
    head.position.set(0, 2.65, 0);

    emblem.add(leftWing, rightWing, head);
    emblem.scale.setScalar(1.35);

    // Orbit controls (drag rotation only, zoom disabled)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let theta = 0;
    let phi = Math.PI / 2.1;
    const distance = 21;

    const onDown = (e: MouseEvent | TouchEvent) => {
      if (window.innerWidth < 1024) return;
      isDragging = true;
      prevX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      prevY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    };
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const cy = 'touches' in e ? e.touches[0].clientY : e.clientY;
      theta -= (cx - prevX) * 0.007;
      phi = Math.max(0.5, Math.min(Math.PI - 0.5, phi - (cy - prevY) * 0.007));
      prevX = cx;
      prevY = cy;
    };
    const onUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    container.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getPixelRatio());
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const resizeObserver = new ResizeObserver(() => onResize());
    resizeObserver.observe(container);

    let isHeroVisible = true;
    const heroEl = heroSectionRef.current;
    const heroVisibilityObserver = heroEl
      ? new IntersectionObserver(
          ([entry]) => {
            isHeroVisible = entry.isIntersecting;
          },
          { threshold: 0.01 }
        )
      : null;
    if (heroEl && heroVisibilityObserver) {
      heroVisibilityObserver.observe(heroEl);
    }

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (window.innerWidth < 1024 && !isHeroVisible) return;
      const t = clock.getElapsedTime();

      camera.position.x = distance * Math.sin(phi) * Math.sin(theta);
      camera.position.y = distance * Math.cos(phi);
      camera.position.z = distance * Math.sin(phi) * Math.cos(theta);
      camera.lookAt(0, 0, 0);

      if (isPlayingRef.current) {
        emblem.rotation.y += 0.006;
      }
      emblem.position.y = Math.sin(t * 0.9) * 0.18;

      sweepLight.position.set(Math.cos(t * 0.7) * 10, Math.sin(t * 0.5) * 6, 9 + Math.sin(t * 0.7) * 3);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      disposed = true;
      heroVisibilityObserver?.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      container.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      container.removeEventListener('touchstart', onDown);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);

      leftGeo.dispose();
      rightGeo.dispose();
      headGeo.dispose();
      blueMat.dispose();
      capMat.dispose();
      pestTexture.dispose();
      envTexture.dispose();
      pmrem.dispose();

      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const [heroMounted, setHeroMounted] = useState(false);
  const [revealedSections, setRevealedSections] = useState<Record<string, boolean>>({
    hero: true,
  });

  // Disparar animación de inicio del Hero inmediatamente al cargar la página principal
  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroMounted(true);
    }, 60);
    return () => clearTimeout(timer);
  }, []);

  // IntersectionObserver SOLO PARA ENTRADAS (una vez visibles, NUNCA se ocultan ni desaparecen)
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (!id) return;

          // Solo entrada: permanece visible permanentemente
          if (entry.isIntersecting) {
            setRevealedSections((prev) => {
              if (prev[id]) return prev;
              return { ...prev, [id]: true };
            });
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Parallax suave en imágenes macro laterales de plagas
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const windowHeight = window.innerHeight;
          document.querySelectorAll<HTMLElement>('.parallax-bg-media').forEach((el) => {
            const parent = el.parentElement;
            if (!parent) return;
            const rect = parent.getBoundingClientRect();
            if (rect.top < windowHeight && rect.bottom > 0) {
              const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
              const translateY = (progress - 0.5) * 45;
              el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(1.05)`;
            }
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isSectionVisible = (id: string) => !!revealedSections[id];
  const getSectionMotion = (id: string) => 'motion-section';

  const handleOpenQuote = (serviceName?: string, details?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    if (details) {
      setSelectedDetails(details);
    }
    setQuoteModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#09111c] text-slate-100 font-sans selection:bg-[#5c7090] selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenQuote={() => handleOpenQuote('Cotización General')} />

      {/* Menú de Acceso Rápido Lateral (Quick Access Dock) */}
      <ScrollDots />

      {/* Floating Actions (WhatsApp & Scroll-to-top) */}
      <FloatingActions />

      {/* Mobile Sticky Bottom CTA Bar (Solicitar Visita de Diagnóstico) */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#060b14]/95 border-t border-[#5c7090]/30 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-[0_-10px_35px_rgba(0,0,0,0.7)] animate-in fade-in duration-300">
        <button
          onClick={() => handleOpenQuote('Cotización General')}
          className="w-full py-3.5 px-6 rounded-xl hero-primary-btn font-black text-xs sm:text-sm tracking-widest uppercase transition-all shadow-[0_4px_20px_rgba(92,112,144,0.4)] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer text-white btn-magnetic"
        >
          <span>SOLICITAR VISITA DE DIAGNÓSTICO</span>
          <span className="text-base font-black">→</span>
        </button>
      </div>

      {/* Modal for Quotations */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        defaultService={selectedService}
        defaultDetails={selectedDetails}
      />

      {/* Ambient Global Liquid Light Orbs (Static radial gradients for GPU performance) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(92,112,144,0.16)_0%,transparent_70%)]" />
        <div className="absolute top-[45%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.12)_0%,transparent_70%)]" />
        <div className="absolute top-[75%] left-[10%] w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.12)_0%,transparent_70%)]" />
      </div>

      {/* Main Fluid Container (Native App Smooth Scroll) */}
      <main id="main-content" className="relative z-10 w-full min-h-screen">
        <div id="main-scroll" className="w-full min-h-screen">

        {/* ========================================================================= */}
        {/* SECCIÓN 1: HERO PRINCIPAL (Split Hero 3D en Desktop / Clean Fit en Móvil) */}
        {/* ========================================================================= */}
        <section
          ref={heroSectionRef}
          id="hero"
          className={`relative w-full h-[100dvh] lg:h-screen lg:max-h-screen flex flex-col justify-center bg-[#05070b] px-4 sm:px-8 lg:px-16 pt-[calc(80px+env(safe-area-inset-top,0px))] sm:pt-[88px] lg:pt-[92px] pb-3 sm:pb-4 lg:pb-5 overflow-hidden ${getSectionMotion('hero')}`}
        >
          {/* Ambient Lighting, Techno Grid & Top Header Glow */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* 110px Grid overlay matching lab-3d */}
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)',
                backgroundSize: '110px 110px',
                WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 78%)',
                maskImage: 'radial-gradient(circle at center, black 30%, transparent 78%)',
              }}
            />
            <div className="absolute -top-28 left-1/2 -translate-x-1/2 h-[24rem] w-[84vw] max-w-[1500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(97,218,251,.16),rgba(10,56,113,.14)_50%,transparent_75%)]" />
            <div className="absolute -top-32 left-[10%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(97,218,251,.15),transparent_70%)]" />
            <div className="absolute bottom-0 right-[5%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(10,56,113,.28),transparent_70%)]" />
            <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent via-[#05070b]/80 to-[#121e2c]" />
          </div>

          <div className="lg:relative mx-auto flex flex-col justify-center w-full max-w-[1600px] lg:grid lg:grid-cols-[1.08fr_0.92fr] items-center gap-4 sm:gap-6 lg:gap-8 xl:gap-10 my-auto z-10">
            {/* Columna Izquierda: Mensaje Comercial, Título Auténtico y Botones de Acción */}
            <div className="relative z-20 max-w-2xl flex flex-col items-start w-full">
              {/* Top Liquid Pill: "Somos los mejores en" */}
              <div
                className={`bloom active inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full hero-top-pill text-[10.5px] sm:text-xs font-normal text-slate-300 tracking-wide select-none mb-1.5 sm:mb-2.5 hero-enter-item ${
                  heroMounted ? 'hero-enter-visible' : 'hero-enter-hidden'
                }`}
                style={{ '--hero-delay': '100ms' } as React.CSSProperties}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span>Manejo Integrado de Plagas · Barranquilla</span>
              </div>

              {/* H1 Heading - Cuadrado, Profesional y Destacado en Móvil / Intacto en Web */}
              <h1
                className={`text-[clamp(2.1rem,7.5vw,2.75rem)] sm:text-[clamp(1.75rem,3.2vw,3.3rem)] font-bold text-white leading-[1.06] tracking-tight break-words max-w-full hero-enter-item ${
                  heroMounted ? 'hero-enter-visible' : 'hero-enter-hidden'
                }`}
                style={{ '--hero-delay': '220ms' } as React.CSSProperties}
              >
                <span className="block">Control de plagas</span>
                <span className="block text-[#5c7090]">con criterio técnico y normativo</span>
              </h1>

              {/* Subtítulo Auténtico Sanivex */}
              <p
                className={`mt-2 sm:mt-2.5 text-xs sm:text-[13px] md:text-sm text-slate-300/85 max-w-xl leading-relaxed font-light break-words hero-enter-item ${
                  heroMounted ? 'hero-enter-visible' : 'hero-enter-hidden'
                }`}
                style={{ '--hero-delay': '360ms' } as React.CSSProperties}
              >
                Nos integramos a su programa de control de plagas como un aliado. Diagnosticamos, monitoreamos y le entregamos recomendaciones claras. Los resultados se construyen visita a visita, con datos y trabajo conjunto.
              </p>

              {/* Botones de Acción (En desktop: Cotizar y Llamar. En móvil: Llamar en hero y Cotizar sticky abajo) */}
              <div
                className={`mt-3.5 sm:mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3 w-full hero-enter-item ${
                  heroMounted ? 'hero-enter-visible' : 'hero-enter-hidden'
                }`}
                style={{ '--hero-delay': '600ms' } as React.CSSProperties}
              >
                {/* Botón Principal (visible en desktop, sticky en móvil) */}
                <button
                  onClick={() => handleOpenQuote('Cotización General')}
                  className="relative overflow-hidden hidden sm:inline-flex py-2.5 sm:py-3 px-6 sm:px-7 rounded-xl hero-primary-btn font-extrabold text-xs sm:text-[13px] tracking-widest uppercase transition-all shadow-[0_4px_20px_rgba(92,112,144,0.4)] active:scale-[0.98] items-center justify-center gap-2.5 cursor-pointer text-white shrink-0 btn-magnetic"
                >
                  <span className="relative z-10 break-words">SOLICITAR VISITA DE DIAGNÓSTICO</span>
                  <span className="relative z-10 font-bold text-sm">→</span>
                  <div className="absolute inset-0 pointer-events-none opacity-30 animate-shimmer-sweep bg-gradient-to-r from-transparent via-white to-transparent" />
                </button>

                {/* Botón Secundario: Llamar directamente */}
                <a
                  href="tel:+573103387722"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl hero-secondary-btn font-bold text-xs sm:text-[13px] tracking-wider uppercase transition-all shadow-lg active:scale-95 cursor-pointer text-[#5c7090] border border-[#5c7090]/40 bg-[#0e1726]/90 hover:bg-[#152338] shrink-0 btn-magnetic"
                >
                  <Phone className="h-4 w-4 text-[#5c7090] fill-[#5c7090] shrink-0" />
                  <span className="break-words">LLAMAR: 310 338 7722</span>
                </a>
              </div>

              {/* WhatsApp Helper link */}
              <a
                href={`${WHATSAPP_BASE}?text=Hola%20SANIVEX,%20deseo%20comunicarme%20para%20un%20servicio%20de%20sanidad.`}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 sm:mt-2.5 text-[11px] sm:text-[11.5px] text-slate-400 hover:text-[#5c7090] transition-colors inline-flex items-center gap-1.5 cursor-pointer hero-enter-item ${
                  heroMounted ? 'hero-enter-visible' : 'hero-enter-hidden'
                }`}
                style={{ '--hero-delay': '700ms' } as React.CSSProperties}
              >
                <span>Puede comunicarse con nosotros vía <span className="font-semibold text-slate-300">WHATSAPP</span></span>
                <span className="font-bold">→</span>
              </a>

              {/* Redes Sociales Oficiales en Hero (Escritorio & Móvil) */}
              <div
                className={`mt-2 sm:mt-2.5 flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs hero-enter-item ${
                  heroMounted ? 'hero-enter-visible' : 'hero-enter-hidden'
                }`}
                style={{ '--hero-delay': '780ms' } as React.CSSProperties}
              >
                <span className="text-[11px] sm:text-[11.5px] text-slate-300 font-medium">
                  Conozca más de nuestro trabajo en...
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-6 w-6 sm:h-7 sm:w-7 rounded-lg bg-white/5 border border-white/10 hover:border-pink-500/50 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110"
                    title="Instagram Oficial Sanivex"
                    aria-label="Instagram Oficial Sanivex"
                  >
                    <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-6 w-6 sm:h-7 sm:w-7 rounded-lg bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-[#0077b5] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110"
                    title="LinkedIn Oficial Sanivex"
                    aria-label="LinkedIn Oficial Sanivex"
                  >
                    <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                  <a
                    href={FACEBOOK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-6 w-6 sm:h-7 sm:w-7 rounded-lg bg-white/5 border border-white/10 hover:border-blue-600/50 hover:bg-[#1877f2] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110"
                    title="Facebook Oficial Sanivex"
                    aria-label="Facebook Oficial Sanivex"
                  >
                    <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                    </svg>
                  </a>
                  <a
                    href={WHATSAPP_BASE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-6 w-6 sm:h-7 sm:w-7 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500 text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110"
                    title="WhatsApp Oficial Sanivex"
                    aria-label="WhatsApp Oficial Sanivex"
                  >
                    <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" />
                  </a>
                </div>
              </div>

              {/* Trust Badges Bar */}
              <div
                className={`mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-white/10 flex flex-wrap items-center gap-2 sm:gap-3.5 text-[10.5px] sm:text-xs text-slate-400 hero-enter-item ${
                  heroMounted ? 'hero-enter-visible' : 'hero-enter-hidden'
                }`}
                style={{ '--hero-delay': '860ms' } as React.CSSProperties}
              >
                <span className="flex items-center gap-1.5 text-slate-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Enfoque MIP
                </span>
                <span className="text-white/20 hidden sm:inline">•</span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-[#61DAFB]" />
                  Concepto sanitario vigente
                </span>
                <span className="text-white/20 hidden sm:inline">•</span>
                <span className="text-slate-300">Informes para auditoría</span>
              </div>
            </div>

            {/* Columna Derecha: Icono 3D de Sanivex (Fondo medio-recortado a la derecha en móvil / Split Hero intacto en desktop >= lg) */}
            <div
              className={`max-lg:pointer-events-none max-lg:absolute max-lg:inset-0 max-lg:z-0 max-lg:overflow-hidden lg:flex lg:relative lg:flex-col lg:justify-center lg:items-end lg:w-full lg:mt-0 lg:order-2 hero-emblem-enter ${
                heroMounted ? 'hero-emblem-visible' : 'hero-emblem-hidden'
              }`}
            >
              <div className="max-lg:absolute max-lg:top-[48%] max-lg:right-0 max-lg:-translate-y-1/2 max-lg:translate-x-[42%] max-lg:w-[min(155vw,660px)] max-lg:opacity-65 lg:relative lg:w-full lg:max-w-[620px] lg:mx-auto lg:mr-0">
                <div className="organic-shell float-core relative aspect-square w-full scroll-grow bg-transparent lg:bg-[#05070b]/40 lg:min-h-[260px] xl:min-h-[320px] lg:max-h-[46vh]">
                  {/* 3D WebGL Canvas */}
                  <div ref={mountRef} className="h-full w-full max-lg:blur-[2.5px] lg:cursor-grab lg:active:cursor-grabbing" />

                  {/* Radial subtle vignette */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(5,7,11,0.5)_100%)] pointer-events-none" />
                </div>
              </div>

              {/* Sutil velo de legibilidad sobre el lado izquierdo del texto solo en móvil */}
              <div className="lg:hidden absolute inset-0 pointer-events-none bg-gradient-to-r from-[#05070b]/85 via-[#05070b]/55 to-[#05070b]/25 backdrop-blur-[1.5px]" />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECCIÓN 2: MANEJO INTEGRADO DE PLAGAS (MIP - Ciclo Metodológico en 3 Fases) */}
        {/* ========================================================================= */}
        <section
          id="mip"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-[#121e2c] via-[#162331] to-[#121e2b] ${getSectionMotion('mip')}`}
        >
          {/* Subtle Ambient Liquid Orbs */}
          <div className="absolute top-1/3 left-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(92,112,144,0.18)_0%,transparent_70%)] pointer-events-none" />

          {/* User's CoMIP Asset on Left Side with Smooth Organic Alpha Mask (Zero middle cuts) */}
          <div
            className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-45 lg:opacity-85"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 22%, rgba(0,0,0,0.6) 38%, transparent 64%)',
              maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 22%, rgba(0,0,0,0.6) 38%, transparent 64%)',
            }}
          >
            <div className="relative h-full w-full lg:w-[56%] parallax-bg-media">
              <Image
                src="/images/Propias/CoMIP-left.jpg"
                alt="Manejo Integrado de Plagas Sanivex"
                fill
                quality={90}
                className="object-cover object-left"
              />
              {/* Tinte azul tenue institucional para integrar con el fondo y no quitar protagonismo a los contenedores */}
              <div className="absolute inset-0 bg-[#0a1828]/55 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a1624]/60 via-[#0e1f33]/50 to-[#121e2c]/90 pointer-events-none" />
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col my-auto items-end">
            {/* Header */}
            <div className="mb-3 lg:mb-4 max-w-2xl w-full text-left self-end">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-pill text-[11px] font-semibold text-[#5c7090] mb-2 motion-item ${
                  isSectionVisible('mip') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '80ms' } as React.CSSProperties}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#5c7090]" />
                Protocolo Metodológico MIP
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight motion-item ${
                  isSectionVisible('mip') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '160ms' } as React.CSSProperties}
              >
                Manejo Integrado de Plagas (MIP)
              </h2>
              <p
                className={`mt-1 text-xs sm:text-sm text-slate-300/90 leading-relaxed font-light motion-item ${
                  isSectionVisible('mip') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '240ms' } as React.CSSProperties}
              >
                El control de plagas es un proceso, no un evento. Trabajamos en tres fases que se repiten y mejoran en cada ciclo, y aplicamos productos solo cuando el monitoreo muestra que se superó el umbral de acción.
              </p>
            </div>

            {/* Interactive Timeline Stepper */}
            <div
              className={`max-w-5xl w-full self-end motion-item ${
                isSectionVisible('mip') ? 'motion-item-visible' : 'motion-item-hidden'
              }`}
              style={{ '--motion-delay': '340ms' } as React.CSSProperties}
            >
              <MipTimeline onOpenQuote={handleOpenQuote} />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECCIÓN 3: CONTROL DE ROEDORES (Diseño Limpio Fondo Blanco)                */}
        {/* ========================================================================= */}
        <section
          id="roedores"
          data-theme="light"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-hidden bg-white text-slate-900 ${getSectionMotion('roedores')}`}
        >
          {/* Top and Bottom Smooth Transitions to integrate seamlessly with adjacent sections */}
          <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#121e2b] via-[#121e2b]/50 to-transparent pointer-events-none z-10" />
          <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#111d2a] via-[#111d2a]/50 to-transparent pointer-events-none z-10" />

          {/* User's asas_blanco.jpg Asset on Right Side with Smooth Organic Alpha Mask (Zero middle cuts) */}
          <div
            className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-25 lg:opacity-100"
            style={{
              WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.6) 45%, transparent 70%)',
              maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.6) 45%, transparent 70%)',
            }}
          >
            <div className="relative h-full w-full lg:w-[56%] ml-auto parallax-bg-media">
              <Image
                src="/images/Propias/asas_blanco.jpg"
                alt="Control Avanzado de Roedores Sanivex"
                fill
                quality={95}
                className="object-cover object-right"
              />
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col my-auto">
            {/* Header */}
            <div className="mb-3 lg:mb-4 max-w-2xl">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-300 text-[11px] font-semibold text-red-900 mb-2 shadow-xs motion-item ${
                  isSectionVisible('roedores') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '80ms' } as React.CSSProperties}
              >
                <AlertTriangle className="h-3 w-3 text-red-700" />
                Vectores de Alta Criticidad Sanitaria
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#09111c] tracking-tight motion-item ${
                  isSectionVisible('roedores') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '160ms' } as React.CSSProperties}
              >
                Control Progresivo de Roedores
              </h2>
              <p
                className={`mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal motion-item ${
                  isSectionVisible('roedores') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '240ms' } as React.CSSProperties}
              >
                Manejo técnico y exclusión física de Rattus norvegicus y Mus musculus. Combinamos monitoreo, cebado en estaciones seguras y sellado de accesos.
              </p>
            </div>

            {/* Interactive Risk Inspector */}
            <div
              className={`w-full max-w-5xl motion-item ${
                isSectionVisible('roedores') ? 'motion-item-visible' : 'motion-item-hidden'
              }`}
              style={{ '--motion-delay': '340ms' } as React.CSSProperties}
            >
              <RodentsRiskInspector onOpenQuote={handleOpenQuote} />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECCIÓN 4: CONTROL DE INSECTOS (Duo-Split + Action Strip Minimalista)      */}
        {/* ========================================================================= */}
        <section
          id="insectos"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-[#111d2a] via-[#152332] to-[#121e2c] ${getSectionMotion('insectos')}`}
        >
          {/* Subtle Ambient Emerald/Cyan Glow */}
          <div className="absolute bottom-1/4 left-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14)_0%,transparent_70%)] pointer-events-none" />

          {/* User's Fondo2.jpg Asset on Left Side (Macro Cockroach/Insect) with Parallax */}
          <div className="absolute left-0 top-0 bottom-0 w-full lg:w-[48%] opacity-40 lg:opacity-75 pointer-events-none z-0 overflow-hidden">
            <div className="relative h-full w-full parallax-bg-media">
              <Image
                src="/images/Propias/Fondo2.jpg"
                alt="Control Profesional de Insectos Sanivex"
                fill
                quality={90}
                className="object-cover object-left"
              />
            </div>
            {/* Subtle Gradient Blend Masks */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#152332] via-[#152332]/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121e2c] via-transparent to-[#111d2a]" />
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-end my-auto">
            {/* Header (Aligned to right for visual harmony with insect on left) */}
            <div className="mb-3 lg:mb-4 max-w-2xl w-full text-left lg:text-left">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/20 text-[11px] font-semibold text-emerald-300 mb-2 motion-item ${
                  isSectionVisible('insectos') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '80ms' } as React.CSSProperties}
              >
                <Bug className="h-3 w-3 text-emerald-400" />
                Control de Rastreros y Voladores
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight motion-item ${
                  isSectionVisible('insectos') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '160ms' } as React.CSSProperties}
              >
                Control Integral de Insectos
              </h2>
              <p
                className={`mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed font-light motion-item ${
                  isSectionVisible('insectos') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '240ms' } as React.CSSProperties}
              >
                Manejo de cucarachas, hormigas, chinches y moscas con geles cebo, trampas de monitoreo y tratamientos focalizados, apoyados en buenas prácticas de orden e higiene.
              </p>
            </div>

            {/* Interactive Vector Matrix */}
            <div
              className={`w-full max-w-5xl motion-item ${
                isSectionVisible('insectos') ? 'motion-item-visible' : 'motion-item-hidden'
              }`}
              style={{ '--motion-delay': '340ms' } as React.CSSProperties}
            >
              <InsectsMatrix onOpenQuote={handleOpenQuote} />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECCIÓN 5: CONTROL DE AVES (Paloma Limpia y 3 Cápsulas Minimalistas)        */}
        {/* ========================================================================= */}
        <section
          id="aves"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-[#121e2c] via-[#142131] to-[#101b28] ${getSectionMotion('aves')}`}
        >
          {/* Subtle Ambient Glow behind the bird */}
          <div className="absolute top-1/3 right-10 h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle,rgba(92,112,144,0.18)_0%,transparent_70%)] pointer-events-none" />

          {/* User's Paloma Asset on Right Side with Parallax */}
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[50%] opacity-75 lg:opacity-100 pointer-events-none z-0 overflow-hidden">
            <div className="relative h-full w-full parallax-bg-media">
              <Image
                src="/images/Propias/PalomaSanivex_dark.jpg"
                alt="Manejo y Exclusión de Aves Urbanas Sanivex"
                fill
                sizes="(max-width: 768px) 92vw, 402px"
                quality={95}
                className="object-cover object-right"
              />
            </div>
            {/* Subtle Gradient Blend Masks on left edge only */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#142131] via-[#142131]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101b28] via-transparent to-[#121e2c]" />
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col my-auto">
            {/* Header */}
            <div className="mb-3 lg:mb-4 max-w-2xl">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-pill text-[11px] font-semibold text-[#5c7090] mb-2 motion-item ${
                  isSectionVisible('aves') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '80ms' } as React.CSSProperties}
              >
                <Building2 className="h-3 w-3 text-[#5c7090]" />
                Protección Estructural & Fachadas
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight motion-item ${
                  isSectionVisible('aves') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '160ms' } as React.CSSProperties}
              >
                Manejo y Exclusión de Aves Urbanas
              </h2>
              <p
                className={`mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed font-light motion-item ${
                  isSectionVisible('aves') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '240ms' } as React.CSSProperties}
              >
                Control ético, disuasivo y no cruento de palomas (Columba livia) en naves industriales y techumbres. Reducimos el deterioro por excremento de aves y los riesgos sanitarios asociados.
              </p>
            </div>

            {/* Interactive Birds Showcase */}
            <div
              className={`w-full max-w-5xl motion-item ${
                isSectionVisible('aves') ? 'motion-item-visible' : 'motion-item-hidden'
              }`}
              style={{ '--motion-delay': '340ms' } as React.CSSProperties}
            >
              <BirdsShowcase onOpenQuote={handleOpenQuote} />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECCIÓN 6: CONTROL DE TERMITAS (Fondo Blanco Limpio Sin Degradados Sucios) */}
        {/* ========================================================================= */}
        <section
          id="termitas"
          data-theme="light"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-hidden bg-white text-slate-900 ${getSectionMotion('termitas')}`}
        >
          {/* Top and Bottom Smooth Transitions to integrate seamlessly with adjacent sections */}
          <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#101b28] via-[#101b28]/50 to-transparent pointer-events-none z-10" />
          <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#101b27] via-[#101b27]/50 to-transparent pointer-events-none z-10" />

          {/* User's Termita Asset on Left Side with Smooth Organic Alpha Mask (Zero middle cuts) */}
          <div
            className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-25 lg:opacity-100"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 22%, rgba(0,0,0,0.6) 38%, transparent 64%)',
              maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 22%, rgba(0,0,0,0.6) 38%, transparent 64%)',
            }}
          >
            <div className="relative h-full w-full lg:w-[56%] parallax-bg-media">
              <Image
                src="/images/Propias/TermitaSanivex.jpg"
                alt="Control Profesional de Termitas Sanivex"
                fill
                quality={95}
                className="object-cover object-left"
              />
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-end my-auto">
            {/* Header */}
            <div className="mb-3 lg:mb-4 max-w-2xl w-full text-left lg:text-left">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-[11px] font-semibold text-amber-900 mb-2 shadow-xs motion-item ${
                  isSectionVisible('termitas') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '80ms' } as React.CSSProperties}
              >
                <Search className="h-3 w-3 text-amber-700" />
                Protección Invisible de la Infraestructura
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#09111c] tracking-tight motion-item ${
                  isSectionVisible('termitas') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '160ms' } as React.CSSProperties}
              >
                Servicios de Control de Termitas
              </h2>
              <p
                className={`mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal motion-item ${
                  isSectionVisible('termitas') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '240ms' } as React.CSSProperties}
              >
                Las termitas consumen celulosa de forma progresiva e imperceptible. Implementamos diagnóstico temprano, barreras químicas perimetrales y monitoreo continuo para mantener bajo control la actividad xilófaga.
              </p>
            </div>

            {/* Interactive Termites Radar */}
            <div
              className={`w-full max-w-5xl motion-item ${
                isSectionVisible('termitas') ? 'motion-item-visible' : 'motion-item-hidden'
              }`}
              style={{ '--motion-delay': '340ms' } as React.CSSProperties}
            >
              <TermitesRadar onOpenQuote={handleOpenQuote} />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECCIÓN 7: SANITIZACIÓN Y DESINFECCIÓN (Diseño Clínico con Mucho Aire)    */}
        {/* ========================================================================= */}
        <section
          id="sanitizacion"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-[#101b27] via-[#0d1622] to-[#0c1522] ${getSectionMotion('sanitizacion')}`}
        >
          {/* Subtle Ambient Teal/Cyan and Coral Glows behind the pathogen */}
          <div className="absolute top-1/3 right-8 lg:right-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.16)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute top-1/4 right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.14)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute top-1/3 left-1/3 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.12)_0%,transparent_70%)] pointer-events-none" />

          {/* User's COVID-19 Virion Asset on Right Side with Parallax */}
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[50%] opacity-65 lg:opacity-90 pointer-events-none z-0 overflow-hidden flex items-center justify-end">
            <div className="relative h-full w-full parallax-bg-media">
              <Image
                src="/images/Propias/covid_virion_trans.webp"
                alt="Control de patógenos y sanitización de superficies Sanivex"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={95}
                className="object-contain object-right lg:scale-105"
              />
            </div>
            {/* Subtle Gradient Blend Masks to prevent harsh seams */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1622] via-[#0d1622]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1522] via-transparent to-[#101b27]" />
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col my-auto">
            {/* Header */}
            <div className="mb-3 lg:mb-4 max-w-2xl">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-pill text-[11px] font-semibold text-teal-300 mb-2 motion-item ${
                  isSectionVisible('sanitizacion') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '80ms' } as React.CSSProperties}
              >
                <Sparkles className="h-3 w-3 text-teal-400" />
                Desinfección ambiental
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight motion-item ${
                  isSectionVisible('sanitizacion') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '160ms' } as React.CSSProperties}
              >
                Sanitización y desinfección
              </h2>
              <p
                className={`mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed font-light motion-item ${
                  isSectionVisible('sanitizacion') ? 'motion-item-visible' : 'motion-item-hidden'
                }`}
                style={{ '--motion-delay': '240ms' } as React.CSSProperties}
              >
                Reducimos la carga microbiana en ambientes y superficies con micro-nebulización en frío (ULV) y desinfectantes de amplio espectro con registro vigente, como complemento de su protocolo de limpieza.
              </p>
            </div>

            {/* Interactive Clinical Sanitization Showcase */}
            <div
              className={`w-full max-w-5xl motion-item ${
                isSectionVisible('sanitizacion') ? 'motion-item-visible' : 'motion-item-hidden'
              }`}
              style={{ '--motion-delay': '340ms' } as React.CSSProperties}
            >
              <SanitizationShowcase />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* TRANSICIÓN Y SEPARADOR ENTRE SERVICIOS Y CALCULADORA                      */}
        {/* ========================================================================= */}
        <ServicesDivider />

        {/* ========================================================================= */}
        {/* SECCIÓN 8: CALCULADORA DE PRESUPUESTO EN 3 CLICS (Express Interactivo)    */}
        {/* ========================================================================= */}
        <section
          id="calculadora"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-[#0a1524] via-[#09111c] to-[#0c1522] ${getSectionMotion('calculadora')}`}
        >
          {/* Subtle Ambient Glows */}
          <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.12)_0%,transparent_70%)] pointer-events-none" />

          <div
            className={`max-w-7xl mx-auto w-full relative z-10 flex flex-col my-auto items-center motion-item ${
              isSectionVisible('calculadora') ? 'motion-item-visible' : 'motion-item-hidden'
            }`}
            style={{ '--motion-delay': '120ms' } as React.CSSProperties}
          >
            <BudgetCalculator
              onGenerateQuote={(data) => {
                handleOpenQuote(data.serviceName, data.details);
              }}
            />
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECCIÓN 8: ¿QUIÉNES SOMOS? / SOBRE SANIVEX (Equipo y Máximos Estándares)  */}
        {/* ========================================================================= */}
        <section
          id="sanivex"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-hidden bg-[#5c7090] ${getSectionMotion('sanivex')}`}
        >
          {/* Top and Bottom Smooth Transitions to integrate seamlessly with adjacent sections */}
          <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#0c1522] via-[#0c1522]/50 to-transparent pointer-events-none z-10" />
          <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#09111c] via-[#09111c]/50 to-transparent pointer-events-none z-10" />

          {/* Subtle Ambient Glows */}
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(186,230,253,0.18)_0%,transparent_70%)] pointer-events-none" />

          <div
            className={`max-w-7xl mx-auto w-full h-full relative z-10 flex flex-col justify-center my-auto motion-item ${
              isSectionVisible('sanivex') ? 'motion-item-visible' : 'motion-item-hidden'
            }`}
            style={{ '--motion-delay': '120ms' } as React.CSSProperties}
          >
            <AboutSanivex onOpenQuote={handleOpenQuote} />
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECCIÓN 9: CONTACTO Y PIE DE PÁGINA (Footer Institucional y Cobertura)     */}
        {/* ========================================================================= */}
        <section
          id="contacto"
          className={`relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 pt-16 sm:pt-20 lg:pt-24 pb-[calc(7.5rem+env(safe-area-inset-bottom,0px))] sm:pb-20 lg:pb-16 overflow-hidden bg-gradient-to-b from-[#09111c] via-[#060b13] to-[#03060a] ${getSectionMotion('contacto')}`}
        >
          {/* Subtle Ambient Glows */}
          <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.12)_0%,transparent_70%)] pointer-events-none" />

          <div
            className={`max-w-7xl mx-auto w-full h-full relative z-10 flex flex-col justify-center my-auto motion-item ${
              isSectionVisible('contacto') ? 'motion-item-visible' : 'motion-item-hidden'
            }`}
            style={{ '--motion-delay': '120ms' } as React.CSSProperties}
          >
            <Footer onOpenQuote={handleOpenQuote} />
          </div>
        </section>
        </div>
      </main>
    </div>
  );
}
