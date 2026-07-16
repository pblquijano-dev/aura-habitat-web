import React, { useState, useEffect } from 'react';
import { DollarSign, Percent, ShieldCheck, Mail, User, Phone, CheckCircle } from 'lucide-react';

interface InvestmentFormProps {
  preselectedProperty: string;
}

export const InvestmentForm: React.FC<InvestmentFormProps> = ({ preselectedProperty }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Departamento');
  const [budget, setBudget] = useState<number>(3500000);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProperty) {
      if (preselectedProperty.includes('Ocean') || preselectedProperty.includes('Departamento')) {
        setInterest('Departamento');
        setBudget(4950000);
      } else if (preselectedProperty.includes('Residencia') || preselectedProperty.includes('Cumbres')) {
        setInterest('Casa');
        setBudget(6800000);
      } else if (preselectedProperty.includes('Lotes') || preselectedProperty.includes('Verde')) {
        setInterest('Terreno');
        setBudget(1850000);
      }
    }
  }, [preselectedProperty]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const downPayment = budget * 0.3;
  const financingAmount = budget * 0.7;
  const monthlyPayment = financingAmount / 36;

  return (
    <section id="planificar" className="py-24 bg-white border-b border-aura-sand/20 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-aura-sage/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-aura-terracotta/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left: Copy & Calculator */}
          <div className="lg:col-span-6 text-left">
            <span className="text-sm font-extrabold uppercase text-aura-terracotta tracking-widest">
              Diagnóstico Financiero
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-aura-charcoal mt-2 mb-6">
              Planifica tu <span className="text-aura-gradient">inversión</span> con certeza
            </h2>
            <p className="text-aura-charcoal/60 mb-8 leading-relaxed font-light">
              Utiliza nuestro simulador interactivo de presupuesto para ver una estructura de pago recomendada. Registra tus datos para recibir una corrida financiera detallada.
            </p>

            {/* Budget Simulator */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-aura-sand/30 shadow-xl shadow-aura-sage/5">
              <h3 className="font-bold text-aura-charcoal text-lg mb-6 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-aura-sage" />
                Simulador de Presupuesto
              </h3>

              {/* Slider */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-aura-charcoal/50 uppercase">Presupuesto de Compra</span>
                  <span className="text-xl font-black text-aura-gradient">{formatPrice(budget)}</span>
                </div>
                <input
                  type="range"
                  min={1000000}
                  max={10000000}
                  step={50000}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-2.5 bg-aura-sand/30 rounded-lg appearance-none cursor-pointer accent-aura-sage focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-aura-charcoal/40 font-bold uppercase mt-1">
                  <span>$1M MXN</span>
                  <span>$5.5M MXN</span>
                  <span>$10M MXN</span>
                </div>
              </div>

              {/* Output Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/40 p-4 rounded-2xl border border-aura-sand/40">
                  <span className="text-[10px] uppercase font-bold text-aura-charcoal/50 block mb-1">Enganche (30%)</span>
                  <p className="text-lg font-black text-aura-charcoal">{formatPrice(downPayment)}</p>
                  <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                    <Percent className="w-3 h-3" /> Apartado rápido
                  </span>
                </div>
                <div className="bg-white/40 p-4 rounded-2xl border border-aura-sand/40">
                  <span className="text-[10px] uppercase font-bold text-aura-charcoal/50 block mb-1">36 MSI</span>
                  <p className="text-lg font-black text-aura-gradient">{formatPrice(monthlyPayment)}</p>
                  <span className="text-[10px] text-aura-charcoal/40 font-semibold block mt-1">Directo con Aura</span>
                </div>
              </div>

              <p className="text-[10px] text-aura-charcoal/40 mt-5 leading-normal">
                *Simulación ilustrativa con fines de planeación. El plan definitivo se adapta en tu diagnóstico personalizado.
              </p>
            </div>
          </div>

          {/* Right: Lead Form */}
          <div className="lg:col-span-6">
            <div className="glass-card rounded-3xl p-8 sm:p-10 relative border border-aura-sand/30 shadow-xl shadow-aura-sage/5">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-aura-gradient rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-aura-blue/20">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-aura-charcoal mb-3">¡Corrida Programada!</h3>
                  <p className="text-aura-charcoal/70 font-light mb-6 text-sm">
                    Hola <strong className="text-aura-terracotta">{name}</strong>. Hemos recibido tu solicitud de diagnóstico financiero para adquirir un <strong className="text-aura-terracotta">{interest}</strong> con presupuesto de <strong className="text-aura-terracotta">{formatPrice(budget)} MXN</strong>.
                  </p>
                  <div className="bg-white/50 p-4 rounded-2xl border border-aura-sand/30 text-left text-xs text-aura-charcoal/60 mb-6">
                    <strong className="text-aura-terracotta">¿Qué sigue?</strong>
                    <ol className="list-decimal pl-4 mt-2 space-y-1.5 font-medium">
                      <li>Un asesor te contactará por Whatsapp al número {phone}.</li>
                      <li>Enviaremos la corrida a {email} con planos y ficha legal.</li>
                    </ol>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-aura-gradient text-white font-bold text-sm rounded-xl hover:brightness-110 hover-transition cursor-pointer shadow-lg shadow-aura-blue/20"
                  >
                    Hacer otra simulación
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="text-left mb-4">
                    <h3 className="text-xl font-bold text-aura-charcoal">Reserva tu Diagnóstico Financiero</h3>
                    <p className="text-xs text-aura-charcoal/60 mt-1">Completa tus datos y un especialista te enviará tu corrida de pagos.</p>
                  </div>

                  {preselectedProperty && (
                    <div className="bg-aura-sand/20 border border-aura-sand/40 px-4 py-3 rounded-xl text-left flex items-center justify-between">
                      <span className="text-xs font-semibold text-aura-charcoal/80">
                        Ficha: <strong className="text-aura-terracotta">{preselectedProperty}</strong>
                      </span>
                      <span className="text-[10px] bg-aura-gradient text-white px-2 py-0.5 rounded-full font-bold uppercase">Preseleccionada</span>
                    </div>
                  )}

                  {/* Nombre */}
                  <div className="text-left">
                    <label className="block text-xs font-bold text-aura-charcoal/60 uppercase tracking-wider mb-2">Nombre Completo</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-aura-charcoal/40">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text" required value={name} onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Juan Pérez Garza"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-aura-sand rounded-xl text-sm focus:outline-none focus:border-aura-sage focus:ring-1 focus:ring-aura-sage font-medium text-aura-charcoal placeholder-aura-charcoal/30"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="text-left">
                    <label className="block text-xs font-bold text-aura-charcoal/60 uppercase tracking-wider mb-2">Correo Electrónico</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-aura-charcoal/40">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@correo.com"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-aura-sand rounded-xl text-sm focus:outline-none focus:border-aura-sage focus:ring-1 focus:ring-aura-sage font-medium text-aura-charcoal placeholder-aura-charcoal/30"
                      />
                    </div>
                  </div>

                  {/* Teléfono */}
                  <div className="text-left">
                    <label className="block text-xs font-bold text-aura-charcoal/60 uppercase tracking-wider mb-2">Teléfono Móvil</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-aura-charcoal/40">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ej. 55 1234 5678"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-aura-sand rounded-xl text-sm focus:outline-none focus:border-aura-sage focus:ring-1 focus:ring-aura-sage font-medium text-aura-charcoal placeholder-aura-charcoal/30"
                      />
                    </div>
                  </div>

                  {/* Tipo de Inversión */}
                  <div className="text-left">
                    <label className="block text-xs font-bold text-aura-charcoal/60 uppercase tracking-wider mb-2">Tipo de Inversión</label>
                    <select
                      value={interest} onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-aura-sand rounded-xl text-sm focus:outline-none focus:border-aura-sage focus:ring-1 focus:ring-aura-sage font-semibold text-aura-charcoal cursor-pointer"
                    >
                      <option value="Departamento" className="bg-white text-aura-charcoal">Departamento (Tulum)</option>
                      <option value="Casa" className="bg-white text-aura-charcoal">Casa Residencial (Querétaro)</option>
                      <option value="Terreno" className="bg-white text-aura-charcoal">Terreno Urbanizado (Mérida)</option>
                    </select>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-aura-gradient text-white font-bold text-sm rounded-xl hover:brightness-110 hover-transition shadow-lg shadow-aura-blue/20 cursor-pointer uppercase tracking-wider"
                  >
                    Obtener Corrida Financiera
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-aura-charcoal/40 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Tus datos están protegidos por nuestro Aviso de Privacidad.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
