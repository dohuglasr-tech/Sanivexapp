'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

interface MipTimelineProps {
  onOpenQuote?: (serviceName: string) => void;
}

const PHASES = [
  {
    id: '01',
    badge: 'FASE 01 • DIAGNÓSTICO',
    badgeVariant: 'blue',
    title: 'Diagnóstico y plan',
    subtitle: 'Inspección detallada de sus instalaciones',
    description:
      'Recorremos sus instalaciones e identificamos focos, accesos y condiciones que favorecen las plagas. Con esa base definimos con usted las medidas, la frecuencia de visitas y los umbrales de acción, según la normativa que aplica a su operación.',
    deliverables: [
      'Focos y refugios identificados',
      'Accesos y puntos críticos',
      'Ubicación de dispositivos en plano',
      'Plan de trabajo acordado',
    ],
    imageSrc: '/images/hero_technician.jpg',
    actionLabel: 'Consultar Diagnóstico Inicial',
    serviceKey: 'MIP - Fase Diagnóstico',
  },
  {
    id: '02',
    badge: 'FASE 02 • MONITOREO',
    badgeVariant: 'amber',
    title: 'Ejecución y monitoreo',
    subtitle: 'Cada visita deja un registro',
    description:
      'Instalamos y revisamos los dispositivos de monitoreo, aplicamos tratamientos focalizados solo cuando se justifican y registramos cada hallazgo. Usted consulta los informes en el Portal de Clientes.',
    deliverables: [
      'Revisión de dispositivos',
      'Tratamientos focalizados',
      'Registro de hallazgos',
      'Informe de cada servicio',
    ],
    imageSrc: '/images/cards/card_blindaje_roedores.jpg',
    actionLabel: 'Conocer Tecnología de Monitoreo',
    serviceKey: 'MIP - Fase Monitoreo',
  },
  {
    id: '03',
    badge: 'FASE 03 • MEJORA',
    badgeVariant: 'emerald',
    title: 'Análisis y mejora continua',
    subtitle: 'Decisiones con datos',
    description:
      'Analizamos las tendencias del monitoreo, ajustamos el plan y le proponemos mejoras estructurales, de higiene o tecnológicas. Sus equipos de orden, limpieza y mantenimiento son parte del resultado: por eso trabajamos en conjunto.',
    deliverables: [
      'Tendencias por zona',
      'Recomendaciones priorizadas',
      'Ajuste del plan',
      'Soporte para sus auditorías',
    ],
    imageSrc: '/images/sanitization_clean.jpg',
    actionLabel: 'Solicitar Asesoría Normativa',
    serviceKey: 'MIP - Fase Normatividad',
  },
];

export const MipTimeline: React.FC<MipTimelineProps> = ({ onOpenQuote: _onOpenQuote }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PHASES[activeIdx];

  return (
    <div className="w-full flex flex-col gap-4 lg:gap-5">
      {/* Interactive Step Navigator / Liquid Timeline Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-2xl bg-[#0b1422]/90 border border-white/20 backdrop-blur-2xl shadow-2xl">
        {PHASES.map((phase, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={phase.id}
              onClick={() => setActiveIdx(idx)}
              className={`relative flex flex-row items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-all duration-300 text-left cursor-pointer select-none min-w-0 w-full ${
                isActive
                  ? 'bg-gradient-to-r from-[#172b44] to-[#122238] border border-cyan-400/50 shadow-[0_0_25px_rgba(97,218,251,0.25)] text-white'
                  : 'hover:bg-white/10 border border-transparent text-slate-300 hover:text-white'
              }`}
            >
              <div
                className={`flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 rounded-lg font-black text-xs transition-colors shrink-0 ${
                  isActive ? 'bg-cyan-500 text-white shadow-md' : 'bg-white/10 text-slate-300'
                }`}
              >
                {phase.id}
              </div>
              <div className="flex flex-col min-w-0 text-left flex-1">
                <span className="text-xs sm:text-xs font-bold text-white leading-tight break-words">
                  {phase.title}
                </span>
                <span className={`text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold mt-0.5 leading-tight break-words ${isActive ? 'text-cyan-300' : 'text-slate-400'}`}>
                  {phase.badge}
                </span>
              </div>
              {isActive && (
                <div className="hidden lg:flex ml-auto items-center">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Dynamic Interactive Stage Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-[#0e1d2e]/95 to-[#08121c]/98 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.65)] p-5 sm:p-7 transition-all duration-500">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-6 items-center">
          {/* Left info column */}
          <div className="flex flex-col items-start text-left">
            {/* Badge pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-[11px] font-semibold text-cyan-300 mb-3 shadow-xs">
              <Sparkles className="h-3 w-3 text-cyan-400" />
              <span>{current.badge}</span>
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-cyan-300 mt-1">
              {current.subtitle}
            </p>
            <p className="mt-3 text-xs sm:text-sm text-slate-200/90 leading-relaxed font-light max-w-xl">
              {current.description}
            </p>

            {/* Phase deliverables list box */}
            <div className="mt-4 py-3 px-3.5 sm:px-4 rounded-xl bg-[#060e18]/90 border border-white/15 w-full max-w-xl shadow-inner">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[11px] sm:text-xs text-slate-200">
                {current.deliverables.map((item, i) => (
                  <span key={i} className="flex items-center gap-1.5 min-w-0">
                    <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span className="leading-snug">{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Guarantee and protocol notice */}
            <div className="mt-5 flex items-center gap-2 text-[11px] text-slate-400 font-light">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
              <span>Plan acordado con su equipo desde el primer día.</span>
            </div>
          </div>

          {/* Right Image Feature with Ambient Ring */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-square w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl group">
            <Image
              src={current.imageSrc}
              alt={current.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Gradient wash */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1320] via-transparent to-transparent opacity-80" />
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#0a1320]/80 backdrop-blur-md border border-white/20 text-[10px] font-bold text-slate-200 tracking-wider uppercase">
              Fase {current.id} en Acción
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
