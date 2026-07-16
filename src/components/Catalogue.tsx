import React, { useState } from 'react';
import type { Property } from '../data/properties';
import { ChevronLeft, ChevronRight, BedDouble, Bath, Maximize, FileText, X } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onRequestInfo: (propertyTitle: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onRequestInfo }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const handleNextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % property.images.length);
  };

  const handlePrevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="glass-card rounded-3xl overflow-hidden hover-transition flex flex-col h-full group hover:border-aura-sand hover:shadow-xl hover:shadow-aura-sage/10 gradient-border-b border border-aura-sand/20">
      {/* Image Gallery */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.images[currentImgIndex]}
          alt={`${property.title} view ${currentImgIndex + 1}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status Badge */}
        <span className={`absolute top-4 left-4 text-xs font-extrabold uppercase px-3 py-1.5 rounded-full shadow-lg ${
          property.status === 'Preventa Exclusiva'
            ? 'bg-aura-gradient text-white'
            : 'bg-white text-aura-charcoal font-black border border-aura-sand'
        }`}>
          {property.status}
        </span>

        {/* Gallery Arrows */}
        <button
          onClick={handlePrevImg}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover-transition z-10"
          aria-label="Imagen anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNextImg}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover-transition z-10"
          aria-label="Siguiente imagen"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {property.images.map((_, idx) => (
            <span
              key={idx}
              className={`w-2 h-2 rounded-full hover-transition ${
                idx === currentImgIndex ? 'bg-aura-sage scale-125' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-xs font-bold uppercase tracking-widest text-aura-terracotta mb-1">
          {property.location}
        </span>

        <h3 className="text-xl font-bold text-aura-charcoal mb-2 line-clamp-1 group-hover:text-aura-gradient hover-transition">
          {property.title}
        </h3>

        <p className="text-2xl font-black text-aura-charcoal mb-3">
          {formatPrice(property.price)} <span className="text-sm font-normal text-aura-charcoal/50">MXN</span>
        </p>

        <p className="text-sm text-aura-charcoal/70 mb-4 line-clamp-3 leading-relaxed flex-grow">
          {property.description}
        </p>

        {/* Tagline highlight */}
        <div className="bg-aura-sand/20 border-l-2 border-aura-sage p-3 rounded-r-xl mb-5">
          <p className="text-xs font-semibold text-aura-charcoal/80">
            {property.tagline}
          </p>
        </div>

        {/* Features Row */}
        <div className="flex items-center justify-between border-t border-aura-sand/30 pt-4 mb-6 text-aura-charcoal/60 text-sm">
          <div className="flex items-center gap-1.5">
            <Maximize className="w-4 h-4 text-aura-sage" />
            <span className="font-semibold">{property.area} m²</span>
          </div>
          {property.bedrooms && (
            <div className="flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-aura-sage" />
              <span className="font-semibold">{property.bedrooms} Rec.</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-aura-blue" />
              <span className="font-semibold">{property.bathrooms} Baños</span>
            </div>
          )}
        </div>

        {/* CTA */}
        <button
          onClick={() => onRequestInfo(property.title)}
          className="w-full py-3.5 bg-transparent border border-aura-sand text-aura-charcoal hover:bg-aura-gradient hover:border-transparent hover:text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover-transition cursor-pointer hover:shadow-lg hover:shadow-aura-blue/20"
        >
          <FileText className="w-4 h-4" />
          <span>Solicitar Ficha Técnica</span>
        </button>
      </div>
    </div>
  );
};

interface CatalogueProps {
  properties: Property[];
  onSelectProperty: (propertyTitle: string) => void;
  activeFilters: { type: string; location: string; priceRange: string };
  onClearFilters: () => void;
}

export const Catalogue: React.FC<CatalogueProps> = ({
  properties,
  onSelectProperty,
  activeFilters,
  onClearFilters,
}) => {
  const isFiltered = activeFilters.type !== 'all' || activeFilters.location !== 'all' || activeFilters.priceRange !== 'all';

  return (
    <section id="catalogo" className="py-24 bg-white border-y border-aura-sand/20 relative">
      {/* Subtle gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-aura-sage/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold uppercase text-aura-terracotta tracking-widest">
            Portafolio Exclusivo
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-aura-charcoal mt-2 mb-4">
            Inversiones de alta <span className="text-aura-gradient">plusvalía</span> y certeza
          </h2>
          <p className="text-aura-charcoal/60 font-light">
            Explora desarrollos cuidadosamente seleccionados para garantizar rentabilidad y certidumbre patrimonial.
          </p>
        </div>

        {/* Filter Status */}
        {isFiltered && (
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <span className="text-sm text-aura-charcoal/50 font-medium">Filtros aplicados:</span>
            {activeFilters.type !== 'all' && (
              <span className="glass-card text-aura-charcoal px-3 py-1 rounded-full text-xs font-semibold">
                Tipo: {activeFilters.type}
              </span>
            )}
            {activeFilters.location !== 'all' && (
              <span className="glass-card text-aura-charcoal px-3 py-1 rounded-full text-xs font-semibold">
                Ubicación: {activeFilters.location}
              </span>
            )}
            {activeFilters.priceRange !== 'all' && (
              <span className="glass-card text-aura-charcoal px-3 py-1 rounded-full text-xs font-semibold">
                Precio: {
                  activeFilters.priceRange === 'under-2m' ? 'Hasta $2M' :
                  activeFilters.priceRange === '2m-5m' ? '$2M - $5M' : 'Más de $5M'
                }
              </span>
            )}
            <button
              onClick={onClearFilters}
              className="text-xs font-bold text-aura-sage hover:text-aura-blue hover:underline flex items-center gap-1 cursor-pointer hover-transition"
            >
              <X className="w-3.5 h-3.5" />
              Limpiar filtros
            </button>
          </div>
        )}

        {/* Grid */}
        {properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onRequestInfo={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-12 text-center max-w-xl mx-auto border border-aura-sand/20">
            <p className="text-lg font-bold text-aura-charcoal mb-2">No se encontraron propiedades</p>
            <p className="text-aura-charcoal/55 text-sm mb-6">
              Intenta cambiar los parámetros de búsqueda o limpiar los filtros.
            </p>
            <button
              onClick={onClearFilters}
              className="px-6 py-3 bg-aura-gradient text-white font-bold text-sm rounded-xl hover:brightness-110 hover-transition shadow-lg shadow-aura-blue/20 cursor-pointer"
            >
              Ver todo el catálogo
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
