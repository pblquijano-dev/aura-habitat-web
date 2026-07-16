import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  location: string;
  investment: string;
  text: string;
  avatar: string;
  rating: number;
}

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      name: 'Alejandra González',
      role: 'Consultora de Negocios',
      location: 'CDMX',
      investment: 'Aura Ocean Dwellings, Tulum',
      text: 'Buscaba diversificar mi portafolio con rentas vacacionales. Aura Hábitat me guió con datos reales de ocupación hotelera y proyecciones de ROI que ya se están cumpliendo. El acompañamiento legal me dio total tranquilidad.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5
    },
    {
      name: 'Mauricio Sandoval',
      role: 'Director Comercial',
      location: 'Monterrey, NL',
      investment: 'Residencia Cumbres Aura, Querétaro',
      text: 'El gran diferenciador de Aura es la transparencia. Me entregaron la carpeta jurídica desde el primer día, libre de gravamen y permisos al corriente. Firmar ante notario con contratos avalados por PROFECO fue clave.',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5
    },
    {
      name: 'Carlos Ruiz',
      role: 'Desarrollador de Software',
      location: 'Mérida, Yuc',
      investment: 'Aura Verde Residencial, Mérida',
      text: 'Invertí en dos lotes residenciales de preventa. La urbanización de primera con casa club ya tiene un avance visible y la plusvalía de mi terreno ha subido más del 15% antes de la entrega formal. Excelente gestión.',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonios" className="py-24 bg-aura-cream relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold uppercase text-aura-terracotta tracking-widest">
            Validación Social
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-aura-charcoal mt-2 mb-4">
            Inversionistas que confían en <span className="text-aura-gradient">Aura</span>
          </h2>
          <p className="text-aura-charcoal/60 font-light">
            Cone las opiniones y experiencias de quienes ya tomaron la decisión de construir su patrimonio con nosotros.
          </p>
        </div>

        {/* Testimonials Frame */}
        <div className="relative bg-white rounded-3xl border border-aura-sand/40 shadow-xl shadow-aura-sage/5 p-8 sm:p-12 md:p-16 gradient-border-b">
          <Quote className="absolute top-6 left-6 text-aura-sand/20 w-24 h-24 pointer-events-none z-0" />

          <div className="relative z-10 min-h-[220px]">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className={`transition-all duration-500 ease-in-out ${
                  idx === activeIndex
                    ? 'opacity-100 translate-x-0 relative'
                    : 'opacity-0 absolute inset-0 -translate-x-8 pointer-events-none'
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6 justify-center sm:justify-start">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-aura-terracotta text-aura-terracotta" />
                  ))}
                </div>

                {/* Review */}
                <p className="text-base sm:text-lg text-aura-charcoal/85 italic leading-relaxed mb-8 text-center sm:text-left">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex flex-col sm:flex-row items-center gap-4 border-t border-aura-sand/20 pt-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-aura-sage shadow-md"
                  />
                  <div className="text-center sm:text-left">
                    <h4 className="font-extrabold text-aura-charcoal text-base">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs text-aura-charcoal/60 font-medium">
                      {testimonial.role} · {testimonial.location}
                    </p>
                    <span className="inline-block mt-0.5 text-xs font-bold text-aura-gradient uppercase tracking-wider">
                      Inversión: {testimonial.investment}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="absolute right-6 bottom-6 flex gap-2">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-aura-sand/40 hover:border-aura-sage text-aura-charcoal/40 hover:text-aura-sage flex items-center justify-center bg-white hover-transition shadow-sm cursor-pointer"
              aria-label="Testimonio anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-aura-sand/40 hover:border-aura-sage text-aura-charcoal/40 hover:text-aura-sage flex items-center justify-center bg-white hover-transition shadow-sm cursor-pointer"
              aria-label="Siguiente testimonio"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full hover-transition cursor-pointer ${
                idx === activeIndex ? 'bg-aura-gradient w-6' : 'bg-aura-sand'
              }`}
              aria-label={`Ir al testimonio ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
