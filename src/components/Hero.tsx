import React, { useState } from 'react';
import { Search, MapPin, Building, DollarSign } from 'lucide-react';

export interface SearchFilters {
  type: string;
  location: string;
  priceRange: string;
}

interface HeroProps {
  onSearch: (filters: SearchFilters) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [type, setType] = useState('all');
  const [location, setLocation] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ type, location, priceRange });
    const catalogSection = document.getElementById('catalogo');
    if (catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-aura-cream">
      {/* Background Image with refined light-to-warm overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1920&q=80"
          alt="Premium Architecture Aura Hábitat"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-aura-cream/50 via-aura-cream/80 to-aura-cream"></div>
      </div>

      {/* Decorative gradient orbs for a professional sunset-blue sky glow */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-aura-terracotta/5 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-aura-blue/5 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl text-left">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-card rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-aura-gradient animate-pulse"></span>
            <span className="text-xs font-bold tracking-widest text-aura-terracotta uppercase">
              Inversión Inmobiliaria Inteligente
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-aura-charcoal leading-[1.1] tracking-tight mb-6">
            Diseñando el escenario de tu{' '}
            <span className="text-aura-gradient">próxima inversión</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-aura-charcoal/75 mb-12 leading-relaxed font-light max-w-2xl">
            Creamos patrimonios con certeza jurídica y alta plusvalía en las zonas con mayor desarrollo del país. Sin fricciones, sin intermediarios informales, solo oportunidades premium.
          </p>

          {/* Search Bar - Glassmorphism */}
          <form
            onSubmit={handleSearchSubmit}
            className="glass-card p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl shadow-aura-sage/10 flex flex-col md:flex-row gap-4 items-center max-w-5xl border border-aura-sand/30"
          >
            {/* Property Type */}
            <div className="w-full flex items-center gap-3 px-3 py-2 border-b md:border-b-0 md:border-r border-aura-sand/20">
              <Building className="w-5 h-5 text-aura-sage shrink-0" />
              <div className="w-full">
                <label className="block text-[10px] uppercase font-bold text-aura-terracotta tracking-widest">
                  Tipo de Propiedad
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-aura-charcoal border-none p-0 focus:ring-0 cursor-pointer"
                >
                  <option value="all" className="bg-white text-aura-charcoal">Todas las opciones</option>
                  <option value="Departamento" className="bg-white text-aura-charcoal">Departamentos</option>
                  <option value="Casa" className="bg-white text-aura-charcoal">Casas Residenciales</option>
                  <option value="Terreno" className="bg-white text-aura-charcoal">Terrenos Urbanizados</option>
                </select>
              </div>
            </div>

            {/* Location */}
            <div className="w-full flex items-center gap-3 px-3 py-2 border-b md:border-b-0 md:border-r border-aura-sand/20">
              <MapPin className="w-5 h-5 text-aura-sage shrink-0" />
              <div className="w-full">
                <label className="block text-[10px] uppercase font-bold text-aura-terracotta tracking-widest">
                  Ubicación
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-aura-charcoal border-none p-0 focus:ring-0 cursor-pointer"
                >
                  <option value="all" className="bg-white text-aura-charcoal">Cualquier ubicación</option>
                  <option value="Tulum" className="bg-white text-aura-charcoal">Tulum, QR</option>
                  <option value="Querétaro" className="bg-white text-aura-charcoal">Querétaro, Qro</option>
                  <option value="Mérida" className="bg-white text-aura-charcoal">Mérida, Yuc</option>
                </select>
              </div>
            </div>

            {/* Budget */}
            <div className="w-full flex items-center gap-3 px-3 py-2">
              <DollarSign className="w-5 h-5 text-aura-sage shrink-0" />
              <div className="w-full">
                <label className="block text-[10px] uppercase font-bold text-aura-terracotta tracking-widest">
                  Presupuesto
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-aura-charcoal border-none p-0 focus:ring-0 cursor-pointer"
                >
                  <option value="all" className="bg-white text-aura-charcoal">Cualquier presupuesto</option>
                  <option value="under-2m" className="bg-white text-aura-charcoal">Hasta $2,000,000 MXN</option>
                  <option value="2m-5m" className="bg-white text-aura-charcoal">$2,000,000 - $5,000,000 MXN</option>
                  <option value="above-5m" className="bg-white text-aura-charcoal">Más de $5,000,000 MXN</option>
                </select>
              </div>
            </div>

            {/* CTA */}
            <button
              type="submit"
              className="w-full md:w-auto px-8 py-4 bg-aura-gradient text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:brightness-110 hover-transition whitespace-nowrap shadow-lg shadow-aura-blue/20 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Buscar</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
