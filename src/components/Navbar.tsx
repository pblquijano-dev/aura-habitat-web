import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled
        ? 'bg-aura-cream/80 backdrop-blur-xl shadow-lg py-3 border-b border-aura-sand/20'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-aura-gradient flex items-center justify-center text-white shadow-lg shadow-aura-blue/20">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-aura-charcoal">Aura</span>
              <span className="font-light text-xl tracking-tight text-aura-gradient"> Hábitat</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { href: '#inicio', label: 'Inicio' },
              { href: '#catalogo', label: 'Catálogo' },
              { href: '#proceso', label: 'Proceso' },
              { href: '#testimonios', label: 'Inversionistas' },
            ].map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-aura-charcoal/80 hover:text-aura-terracotta hover-transition">
                {link.label}
              </a>
            ))}
            <a href="#planificar" className="px-5 py-2.5 text-sm font-bold text-white bg-aura-gradient rounded-xl shadow-lg shadow-aura-blue/20 hover:brightness-110 hover-transition">
              Planifica tu Inversión
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-aura-charcoal/80 hover:text-aura-terracotta focus:outline-none hover-transition">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-aura-cream/95 backdrop-blur-xl border-t border-aura-sand/20 shadow-xl transition-all duration-300 ${
        isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
      }`}>
        <div className="px-4 pt-4 pb-6 space-y-2">
          {[
            { href: '#inicio', label: 'Inicio' },
            { href: '#catalogo', label: 'Catálogo' },
            { href: '#proceso', label: 'Proceso de Compra' },
            { href: '#testimonios', label: 'Inversionistas' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-semibold text-aura-charcoal/80 hover:text-aura-terracotta hover:bg-aura-sand/10 hover-transition"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#planificar"
            onClick={() => setIsOpen(false)}
            className="block text-center px-4 py-3.5 rounded-xl text-base font-bold text-white bg-aura-gradient shadow-lg shadow-aura-blue/20 hover:brightness-110 hover-transition mt-2"
          >
            Planifica tu Inversión
          </a>
        </div>
      </div>
    </nav>
  );
};
