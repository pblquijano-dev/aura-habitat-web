import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, ChevronRight } from 'lucide-react';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  actions?: { label: string; actionType: 'scroll' | 'link'; target: string }[];
}

export const AiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: '¡Hola! Bienvenido a Aura Hábitat. Soy tu asesor virtual inteligente. ¿Qué tipo de propiedad tienes en mente o qué dudas tienes sobre tu plan de inversión?',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(false), 9000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleActionClick = (targetId: string) => {
    setIsOpen(false);
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const selectQuickOption = (optionText: string, typeKey: string) => {
    setMessages(prev => [...prev, { sender: 'user', text: optionText, timestamp: new Date() }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let botResponseText = '';
      let botActions: Message['actions'] = [];

      switch (typeKey) {
        case 'terrenos':
          botResponseText = '¡Excelente elección! Mérida es de las zonas más seguras y con mayor plusvalía del país. En "Aura Verde" ofrecemos lotes de 420m² desde $1,850,000 MXN con planes de hasta 36 Meses Sin Intereses.';
          botActions = [
            { label: 'Ver terrenos en catálogo', actionType: 'scroll', target: 'catalogo' },
            { label: 'Cotizar Lote', actionType: 'scroll', target: 'planificar' }
          ];
          break;
        case 'departamentos':
          botResponseText = 'Los departamentos vacacionales en Tulum representan una alta rentabilidad. Nuestro desarrollo "Aura Ocean Dwellings" ofrece preventa con ROI proyectado del 12% anual desde $4.95M MXN.';
          botActions = [
            { label: 'Ver departamentos', actionType: 'scroll', target: 'catalogo' },
            { label: 'Cotizar Departamento', actionType: 'scroll', target: 'planificar' }
          ];
          break;
        case 'casas':
          botResponseText = 'Para entrega inmediata, tenemos la espectacular "Residencia Cumbres Aura" en Querétaro por $6.8M MXN. 285m² de construcción, acabados de mármol y club privado.';
          botActions = [
            { label: 'Ver casas en catálogo', actionType: 'scroll', target: 'catalogo' },
            { label: 'Planificar crédito', actionType: 'scroll', target: 'planificar' }
          ];
          break;
        case 'financiamiento':
          botResponseText = 'Tenemos financiamiento directo sin revisar buró para preventas. 30% de enganche y hasta 36 MSI. Usa nuestro simulador interactivo para estimar tus mensualidades en tiempo real.';
          botActions = [{ label: 'Ir al simulador de pagos', actionType: 'scroll', target: 'planificar' }];
          break;
        default:
          botResponseText = 'Te recomiendo registrar tus datos en el simulador de financiamiento para que un asesor experto diseñe una propuesta a tu medida.';
          botActions = [{ label: 'Ir a simulador', actionType: 'scroll', target: 'planificar' }];
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botResponseText, timestamp: new Date(), actions: botActions }]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">

      {/* Floating Bubble */}
      {showBubble && !isOpen && (
        <div className="relative mr-4 mb-3 max-w-[280px] glass-card shadow-xl shadow-aura-sage/10 p-4 rounded-2xl text-left hover-transition animate-bounce border-aura-sand/30">
          <button onClick={() => setShowBubble(false)} className="absolute top-2 right-2 text-aura-charcoal/30 hover:text-aura-charcoal/60" aria-label="Cerrar globo">
            <X className="w-3 h-3" />
          </button>
          <div className="flex gap-2.5 items-start">
            <span className="w-6 h-6 rounded-full bg-aura-gradient text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 shadow-md shadow-aura-blue/20">A</span>
            <p className="text-xs text-aura-charcoal/80 leading-normal font-medium">
              👋 Hola, soy el asistente inteligente de Aura. ¿Buscas un terreno residencial o un departamento para rentar? Te ayudo a cotizar en segundos.
            </p>
          </div>
          <div className="absolute right-4 bottom-[-6px] w-3 h-3 bg-white border-r border-b border-aura-sand/40 rotate-45"></div>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => { setIsOpen(true); setShowBubble(false); }}
          className="w-14 h-14 bg-aura-gradient text-white rounded-full flex items-center justify-center shadow-2xl shadow-aura-blue/20 hover:brightness-110 hover:scale-105 hover-transition relative cursor-pointer"
          aria-label="Abrir chat"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
        </button>
      )}

      {/* Expanded Chat */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[380px] h-[500px] rounded-3xl shadow-xl shadow-aura-sage/10 overflow-hidden flex flex-col hover-transition glass-card border border-aura-sand/40">

          {/* Header */}
          <div className="bg-aura-gradient text-white px-5 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center font-bold text-white shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-aura-terracotta rounded-full"></span>
              </div>
              <div className="text-left">
                <h4 className="font-extrabold text-sm leading-none">Asistente Aura IA</h4>
                <span className="text-[10px] text-white/80 font-semibold tracking-wider uppercase">En línea</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white hover-transition" aria-label="Cerrar chat">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-aura-cream/95">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-aura-gradient text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm shadow-aura-blue/20">A</div>
                )}
                <div className="max-w-[75%] text-left">
                  <div className={`p-3.5 rounded-2xl text-xs font-medium leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-aura-gradient text-white rounded-tr-none'
                      : 'glass-card text-aura-charcoal/90 rounded-tl-none border border-aura-sand/40'
                  }`}>
                    {msg.text}
                  </div>
                  {msg.sender === 'bot' && msg.actions && (
                    <div className="mt-2.5 space-y-1.5">
                      {msg.actions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          onClick={() => handleActionClick(act.target)}
                          className="w-full text-left px-3 py-2 bg-aura-sand/20 border border-aura-sand/30 hover:bg-aura-gradient hover:border-transparent hover:text-white text-aura-terracotta font-bold text-[11px] rounded-lg hover-transition flex items-center justify-between cursor-pointer"
                        >
                          {act.label}
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  )}
                  <span className="text-[9px] text-aura-charcoal/40 block mt-1 px-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-aura-sand/30 text-aura-charcoal/60 text-xs font-bold flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-aura-gradient text-white text-xs font-bold flex items-center justify-center shrink-0">A</div>
                <div className="glass-card p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 border border-aura-sand/40">
                  <span className="w-1.5 h-1.5 bg-aura-sage rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-aura-sage rounded-full animate-bounce [animation-delay:75ms]"></span>
                  <span className="w-1.5 h-1.5 bg-aura-sage rounded-full animate-bounce [animation-delay:150ms]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Options */}
          <div className="p-3 bg-white border-t border-aura-sand/20 flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
            {[
              { label: 'Terrenos Mérida 🌳', text: 'Ver terrenos residenciales 🌳', key: 'terrenos' },
              { label: 'Deptos Tulum 🌊', text: 'Ver departamentos vacacionales 🌊', key: 'departamentos' },
              { label: 'Casas Qro 🏡', text: 'Ver casas en Querétaro 🏡', key: 'casas' },
              { label: 'Pagos MSI 💰', text: 'Planes de pago a MSI 💰', key: 'financiamiento' },
            ].map((opt) => (
              <button
                key={opt.key}
                onClick={() => selectQuickOption(opt.text, opt.key)}
                className="text-[10px] bg-aura-cream hover:bg-aura-sand/40 hover:text-aura-terracotta text-aura-charcoal/70 font-bold px-2.5 py-1.5 rounded-full hover-transition cursor-pointer border border-aura-sand/40"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Input (simulated) */}
          <div className="p-3 bg-white border-t border-aura-sand/20 flex gap-2 items-center">
            <input type="text" disabled placeholder="Preguntas rápidas activadas..."
              className="flex-grow bg-aura-cream/50 border border-aura-sand/40 rounded-xl px-3 py-2 text-xs font-semibold text-aura-charcoal/40 cursor-not-allowed focus:outline-none" />
            <button disabled className="w-8 h-8 rounded-xl bg-aura-cream/30 text-aura-charcoal/20 flex items-center justify-center cursor-not-allowed shrink-0" aria-label="Enviar">
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
