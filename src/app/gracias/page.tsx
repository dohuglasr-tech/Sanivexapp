import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, ArrowLeft, MessageCircle } from 'lucide-react';
import { WHATSAPP_BASE } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Solicitud recibida',
  description: 'Confirmación de solicitud de diagnóstico y servicio técnico en Sanivex.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function GraciasPage() {
  const whatsappUrl = `${WHATSAPP_BASE}?text=${encodeURIComponent(
    'Hola SANIVEX, acabo de enviar el formulario web y deseo confirmar mi solicitud.'
  )}`;

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#05070b] text-slate-100 flex items-center justify-center px-4 py-16 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.18)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14)_0%,transparent_70%)]" />

      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-white/15 bg-gradient-to-b from-slate-900/95 to-[#060c14]/98 p-6 sm:p-10 text-center shadow-[0_25px_60px_rgba(0,0,0,0.65)]">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-400 mb-5 shadow-[0_0_25px_rgba(52,211,153,0.25)]">
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          ¡Solicitud recibida!
        </h1>

        <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
          Gracias por contactar a SANIVEX. Un especialista técnico revisará su caso y se comunicará con usted para coordinar el diagnóstico.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Escribir por WhatsApp</span>
          </a>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-semibold text-xs sm:text-sm transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al inicio</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
