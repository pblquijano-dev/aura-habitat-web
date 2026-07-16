import React from 'react';
import { Landmark, Mail, Phone, MapPin, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-aura-navy text-white pt-16 pb-8 border-t border-aura-sand/20 relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-aura-blue/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

          {/* Brand */}
          <div className="text-left space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-aura-gradient flex items-center justify-center text-white shadow-lg shadow-aura-blue/20">
                <Landmark className="w-4.5 h-4.5" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">Aura <span className="font-light text-aura-gradient">Hábitat</span></span>
            </div>
            <p className="text-xs text-white/40 font-light leading-relaxed">
              Desarrolladora inmobiliaria comprometida con la transparencia legal y el retorno de inversión estratégica en México.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-aura-sage">
              <Shield className="w-4 h-4 shrink-0" />
              <span>Contratos registrados ante PROFECO</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-4">Nuestra Empresa</h4>
            <ul className="space-y-2 text-xs font-medium text-white/35">
              <li><a href="#inicio" className="hover:text-aura-sage hover-transition">Inicio</a></li>
              <li><a href="#catalogo" className="hover:text-aura-sage hover-transition">Catálogo de Desarrollos</a></li>
              <li><a href="#proceso" className="hover:text-aura-sage hover-transition">Proceso de Compra</a></li>
              <li><a href="#testimonios" className="hover:text-aura-sage hover-transition">Inversionistas</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-left space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-4">Contacto Oficial</h4>
            <div className="flex items-start gap-2.5 text-xs text-white/35">
              <Phone className="w-4 h-4 text-aura-sage shrink-0 mt-0.5" />
              <span>+52 (55) 8954 3210</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-white/35">
              <Mail className="w-4 h-4 text-aura-sage shrink-0 mt-0.5" />
              <span>contacto@aurahabitat.com</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-white/35">
              <MapPin className="w-4 h-4 text-aura-sage shrink-0 mt-0.5" />
              <span className="leading-relaxed">Av. Paseo de la Reforma 405, Piso 12, Lomas de Chapultepec, CDMX.</span>
            </div>
          </div>

          {/* Legal */}
          <div className="text-left space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-4">Certeza Jurídica</h4>
            <p className="text-[11px] text-white/30 leading-relaxed font-light">
              Todas nuestras transacciones se realizan bajo el protocolo de la NOM-247-SE-2021. Las preventas cuentan con fideicomisos autorizados de administración y pago.
            </p>
            <div className="text-[10px] text-white/20 font-semibold uppercase">
              R.C.I. Reg. N°: DGI-2025/MQR-094
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-white/25">
          <p>© {new Date().getFullYear()} Aura Hábitat Desarrollos S.A. de C.V. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 sm:mt-0 font-medium">
            <a href="#privacidad" className="hover:text-white/50 hover-transition">Aviso de Privacidad</a>
            <span>·</span>
            <a href="#terminos" className="hover:text-white/50 hover-transition">Términos y Condiciones</a>
            <span>·</span>
            <a href="#mapadesitio" className="hover:text-white/50 hover-transition">Mapa de Sitio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
