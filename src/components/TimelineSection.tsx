import React, { useState } from 'react';
import { Calendar, Search, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface TimelineStep {
  phase: string;
  title: string;
  problem: string;
  solution: string;
  details: string[];
  icon: React.ReactNode;
}

export const TimelineSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: TimelineStep[] = [
    {
      phase: 'Fase 1',
      title: 'Diagnóstico Financiero a tu Medida',
      problem: 'Las inmobiliarias tradicionales venden a base de presión sin importar si la estructura de pago se adapta a tu flujo mensual.',
      solution: 'Establecemos tu capacidad real de inversión, analizamos planes de pago y proyectamos el enganche óptimo.',
      details: [
        'Perfilamiento de capacidad de pago mensual.',
        'Simulación de esquemas de crédito o financiamiento directo.',
        'Alineación del horizonte de inversión (corto, mediano o largo plazo).'
      ],
      icon: <Calendar className="w-5 h-5" />
    },
    {
      phase: 'Fase 2',
      title: 'Selección Inteligente y Proyección de ROI',
      problem: 'Ausencia de datos reales. Muchas agencias prometen plusvalías estratosféricas sin sustento técnico.',
      solution: 'Te presentamos opciones viables con corridas financieras basadas en el crecimiento real de la zona.',
      details: [
        'Análisis comparativo de mercado (ACM).',
        'Estudio de plusvalía histórica y proyecciones de rentas vacacionales.',
        'Visitas físicas o recorridos virtuales interactivos 3D.'
      ],
      icon: <Search className="w-5 h-5" />
    },
    {
      phase: 'Fase 3',
      title: 'Certeza Legal Absoluta y Cierre',
      problem: 'Falta de transparencia. Contratos confusos, letras chiquitas y desarrolladores sin permisos municipales.',
      solution: 'Te entregamos una carpeta legal completa con escrituras, permisos y contratos avalados ante PROFECO.',
      details: [
        'Revisión minuciosa del estatus jurídico del predio.',
        'Firma de contrato de compraventa ante notario público certificado.',
        'Acompañamiento post-venta hasta la entrega física de la posesión.'
      ],
      icon: <ShieldCheck className="w-5 h-5" />
    }
  ];

  return (
    <section id="proceso" className="py-24 bg-aura-cream relative overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-1/3 -right-40 w-80 h-80 bg-aura-terracotta/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 -left-40 w-80 h-80 bg-aura-blue/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold uppercase text-aura-terracotta tracking-widest">
            Transparencia Sin Fricciones
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-aura-charcoal mt-2 mb-4">
            Tu camino hacia una inversión <span className="text-aura-gradient">segura y clara</span>
          </h2>
          <p className="text-aura-charcoal/60 font-light">
            Adiós a la incertidumbre. Nuestro proceso guiado te da control absoluto en cada etapa de tu adquisición.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left: Timeline */}
          <div className="lg:col-span-6">
            <ol className="relative ml-4">
              {/* Gradient vertical line */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-aura-cyan via-aura-royal to-aura-blue"></div>

              {steps.map((step, idx) => (
                <li key={idx} className="mb-10 ml-8 cursor-pointer group" onClick={() => setActiveStep(idx)}>
                  {/* Step Bullet */}
                  <span className={`absolute w-9 h-9 rounded-full -left-[18px] flex items-center justify-center border-2 hover-transition shadow-lg ${
                    activeStep === idx
                      ? 'bg-aura-gradient border-transparent text-white scale-110 shadow-aura-blue/20'
                      : 'bg-white border-aura-sand text-aura-charcoal/50 group-hover:border-aura-sage group-hover:text-aura-sage'
                  }`}>
                    {step.icon}
                  </span>

                  {/* Step Body */}
                  <div className={`p-5 rounded-2xl border hover-transition ${
                    activeStep === idx
                      ? 'glass-card !border-aura-sage/30 shadow-md shadow-aura-sage/5'
                      : 'bg-transparent border-transparent hover:bg-aura-sand/10'
                  }`}>
                    <span className={`text-xs font-bold uppercase tracking-widest ${
                      activeStep === idx ? 'text-aura-sage' : 'text-aura-charcoal/40'
                    }`}>
                      {step.phase}
                    </span>
                    <h3 className="text-lg font-bold text-aura-charcoal mt-0.5 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-aura-charcoal/70 line-clamp-2">
                      {step.solution}
                    </p>
                    <span className={`mt-2 inline-flex items-center gap-1 text-xs font-bold text-aura-terracotta hover-transition ${
                      activeStep === idx ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}>
                      Ver detalles <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Detail Card */}
          <div className="lg:col-span-6">
            <div className="glass-card rounded-3xl p-8 sm:p-10 shadow-xl shadow-aura-sage/5 relative overflow-hidden min-h-[460px] flex flex-col justify-between border border-aura-sand/30">

              {/* Subtle glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-aura-blue/5 rounded-full -mr-16 -mt-16 blur-[80px] pointer-events-none"></div>

              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="px-4 py-1.5 bg-aura-gradient text-white text-xs font-extrabold uppercase tracking-widest rounded-full shadow-md shadow-aura-blue/20">
                    {steps[activeStep].phase}
                  </span>
                  <span className="text-xs text-aura-charcoal/40 font-medium">Aura Hábitat Certifica</span>
                </div>

                <h3 className="text-2xl font-black text-aura-charcoal mb-4">
                  {steps[activeStep].title}
                </h3>

                {/* Problem */}
                <div className="bg-red-50 border border-red-100 p-4 rounded-xl mb-6">
                  <span className="text-[10px] uppercase font-bold text-red-700 tracking-wider block mb-1">
                    El gran problema tradicional:
                  </span>
                  <p className="text-sm text-red-900/80 font-light">
                    {steps[activeStep].problem}
                  </p>
                </div>

                {/* Solution */}
                <div className="mb-6">
                  <span className="text-[10px] uppercase font-bold text-aura-terracotta tracking-wider block mb-1">
                    Nuestra solución:
                  </span>
                  <p className="text-base text-aura-charcoal font-medium leading-relaxed">
                    {steps[activeStep].solution}
                  </p>
                </div>

                {/* Details */}
                <div className="space-y-2.5">
                  {steps[activeStep].details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-aura-charcoal/70">
                      <CheckCircle2 className="w-4 h-4 text-aura-sage shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-aura-sand/20 pt-6 mt-8">
                <a
                  href="#planificar"
                  className="inline-flex items-center gap-2 text-sm font-bold text-aura-gradient hover:brightness-125 hover-transition"
                >
                  Planifica tu diagnóstico gratuito ahora
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
