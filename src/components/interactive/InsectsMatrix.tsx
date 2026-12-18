'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Bug, Sparkles, ArrowRight } from 'lucide-react';

interface InsectsMatrixProps {
  onOpenQuote?: (serviceName: string) => void;
}

const SPECIMENS = [
  {
    id: 'cucarachas',
    name: 'Cucarachas',
    scientific: 'Blattella germanica / Periplaneta',
    badge: 'Muy común en gastronomía',
    badgeVariant: 'amber',
    subtitle: 'Geles cebo',
    description:
      'Geles cebo de baja toxicidad: las cucarachas los consumen y transfieren el ingrediente activo al resto de la colonia, sin necesidad de suspender la operación.',
    techMethod: 'Geles cebo + tratamiento focalizado cuando se requiera',
    reentryTime: 'Según la ficha técnica del producto (se informa antes del servicio).',
    effectiveness: 'Reducción progresiva comprobada',
    imageSrc: '/images/cards/card_cucarachas.jpg',
    actionLabel: 'Solicitar Tratamiento para Cucarachas',
    serviceKey: 'Control de Insectos - Cucarachas',
  },
  {
    id: 'chinches',
    name: 'Chinches de cama',
    scientific: 'Cimex lectularius',
    badge: 'Común en hoteles y residencias',
    badgeVariant: 'purple',
    subtitle: 'Vapor + tratamiento residual',
    description:
      'Inspeccionamos colchones, camas, muebles y zócalos. Aplicamos vapor seco en colchones y muebles, tratamos grietas y molduras con producto residual focalizado y le damos recomendaciones para el manejo de ropa de cama. El control requiere visitas de seguimiento.',
    techMethod: 'Vapor seco + tratamiento residual focalizado',
    reentryTime: 'Según la ficha técnica del producto (se informa antes del servicio).',
    effectiveness: 'Impacto directo en ciclo biológico',
    imageSrc: '/images/cards/card_chinches.jpg',
    actionLabel: 'Solicitar Tratamiento para Chinches',
    serviceKey: 'Control de Insectos - Chinches',
  },
  {
    id: 'voladores',
    name: 'Moscas y voladores',
    scientific: 'Musca domestica & Dípteros',
    badge: 'Enfoque BPM',
    badgeVariant: 'emerald',
    subtitle: 'Lámparas atrapainsectos UV',
    description:
      'Lámparas UV con láminas adhesivas de captura. Permiten monitorear y reducir moscas y otros voladores sin aplicar productos en las áreas de proceso.\nPara insectos de granos almacenados usamos trampas con feromonas específicas.',
    techMethod: 'Atracción UV + lámina adhesiva',
    reentryTime: 'Según la ficha técnica del producto (se informa antes del servicio).',
    effectiveness: 'Monitoreo y conteo periódico',
    imageSrc: '/images/cards/card_voladores.jpg',
    actionLabel: 'Instalar Lámparas UV Industriales',
    serviceKey: 'Control de Insectos - Voladores',
  },
];

export const InsectsMatrix: React.FC<InsectsMatrixProps> = ({ onOpenQuote: _onOpenQuote }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SPECIMENS[selectedIdx];

  const handleGoToResidentialQuote = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('select-calculator-sector', {
          detail: { sectorId: 'residencial' },
        })
      );
      const calcEl = document.getElementById('calculadora');
      if (calcEl) {
        calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 lg:gap-5">
      {/* Specimen chips bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-2xl bg-[#0b1624]/95 border border-white/15 shadow-2xl">
        {SPECIMENS.map((specimen, idx) => {
          const isActive = idx === selectedIdx;
          return (
            <button
              key={specimen.id}
              onClick={() => setSelectedIdx(idx)}
              className={`relative flex flex-row items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-300 text-left cursor-pointer select-none min-w-0 w-full ${
                isActive
                  ? 'bg-gradient-to-r from-[#0d2a23] to-[#0a1e1b] border border-emerald-400/50 shadow-[0_0_25px_rgba(16,185,129,0.25)] text-white'
                  : 'hover:bg-white/10 border border-transparent text-slate-300 hover:text-white'
              }`}
            >
              <div
                className={`flex items-center justify-center h-7 w-7 rounded-lg transition-colors shrink-0 ${
                  isActive ? 'bg-emerald-500 text-white shadow-md' : 'bg-white/10 text-slate-300'
                }`}
              >
                <Bug className="h-3.5 w-3.5" />
              </div>
              <div className="flex flex-col min-w-0 text-left flex-1">
                <span className="text-xs sm:text-xs font-bold text-white break-words leading-tight">
                  {specimen.name}
                </span>
                <span className="text-[10px] text-slate-400 italic break-words leading-tight mt-0.5">
                  {specimen.scientific}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Specimen Display Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#0d1d1a]/95 to-[#071313]/98 shadow-[0_25px_60px_rgba(0,0,0,0.65)] p-5 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-6 items-center">
          {/* Left Details */}
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-semibold text-emerald-300 mb-3 shadow-xs">
              <Sparkles className="h-3 w-3 text-emerald-400" />
              <span>{current.badge}</span>
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {current.name} • <span className="text-emerald-400 font-light text-lg sm:text-xl">{current.subtitle}</span>
            </h3>
            <span className="text-xs text-slate-400 italic font-mono mt-0.5">
              Clasificación: {current.scientific}
            </span>

            <p className="mt-3 text-xs sm:text-sm text-slate-200/90 leading-relaxed font-light max-w-xl whitespace-pre-line">
              {current.description}
            </p>

            {/* Quick Specs Grid */}
            <div className="mt-4 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2 sm:gap-2.5 w-full max-w-md">
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#050f0e]/90 border border-white/15 min-w-0 flex flex-col justify-center shadow-inner">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Método Técnico</span>
                <span className="text-xs font-semibold text-slate-200 mt-1 block leading-snug break-words">{current.techMethod}</span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#050f0e]/90 border border-white/15 min-w-0 flex flex-col justify-center shadow-inner">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Tiempo Reingreso</span>
                <span className="text-xs font-semibold text-emerald-300 mt-1 block leading-snug break-words">{current.reentryTime}</span>
              </div>
            </div>
          </div>

          {/* Right Image Feature */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-square w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl group">
            <Image
              src={current.imageSrc}
              alt={current.name}
              fill
              sizes="(max-width: 768px) 92vw, 402px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091414] via-transparent to-transparent opacity-80" />
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#091414]/90 border border-white/15 text-[10px] font-bold text-slate-200 tracking-wider uppercase">
              Control Biorracional
            </div>
          </div>
        </div>
      </div>

      {current.id === 'cucarachas' && (
        <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-r from-[#0d1d1a]/95 via-[#0a1816]/95 to-[#071313]/98 shadow-[0_15px_40px_rgba(0,0,0,0.45)] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
          <div className="flex flex-col items-start max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-bold tracking-wider uppercase text-emerald-300">
              HOGARES Y CONJUNTOS
            </span>
            <h4 className="text-sm sm:text-base font-extrabold text-white mt-1.5">
              Control de cucarachas sin aspersiones
            </h4>
            <p className="mt-1 text-xs text-slate-300/90 leading-relaxed font-light">
              Usamos geles cebo de baja toxicidad y tratamientos focalizados. En la mayoría de los casos no tiene que desocupar ni sacar sus cosas, puede ver cómo trabajamos y en los días siguientes empieza a notar la reducción de actividad.
            </p>
          </div>
          <button
            type="button"
            onClick={handleGoToResidentialQuote}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 hover:text-white text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95"
          >
            <span>Calcular valor de referencia</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
