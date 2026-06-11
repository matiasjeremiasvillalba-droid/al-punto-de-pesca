"use client";

import React from 'react';
import { Phone, Users, Shield, Anchor, Video, Play, ExternalLink } from 'lucide-react';

export default function Home() {
  const whatsappLink = "https://wa.me/tu-numero-aqui"; 

  return (
    <div className="min-h-screen bg-[#061322] text-[#F5F7FA] font-sans antialiased selection:bg-[#D4A017] selection:text-black pb-12">
      
      {/* ENCABEZADO / MENU */}
      <header className="border-b border-gray-800/60 bg-[#061322]/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* LOGO OFICIAL */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative p-0.5 bg-white rounded shadow-md border border-gray-700/50 transition-transform group-hover:scale-105">
              <img 
                src="/logo.png" 
                alt="Al Punto de Pesca Logo" 
                className="h-14 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-bold">
                AL PUNTO DE
              </span>
              <span className="text-xl font-black tracking-widest text-white mt-0.5">
                PESCA
              </span>
            </div>
          </a>

          {/* NAV PREMIUM */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide">
            <a href="#comunidad" className="text-gray-300 hover:text-[#D4A017] transition-colors">Comunidad</a>
            <a href="#ecosistema" className="text-gray-300 hover:text-[#D4A017] transition-colors">Contenido</a>
            <a href="#informes" className="text-gray-300 hover:text-[#D4A017] transition-colors">El Pique</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-[#D4A017] text-[#061322] px-5 py-2.5 rounded shadow-lg shadow-[#D4A017]/10 font-bold hover:bg-[#b88a12] active:scale-95 transition-all flex items-center gap-2">
              <Phone size={15} className="fill-current" /> Contacto Directo
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-24 pb-20 border-b border-gray-900 bg-gradient-to-b from-[#0b1f33]/30 via-[#061322] to-[#061322]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#102d4a]/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4A017]/10 border border-[#D4A017]/30 text-[#D4A017] text-xs font-bold uppercase tracking-widest mb-6">
            <Anchor size={12} /> El punto de encuentro del pescador
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 uppercase leading-[1.15]">
            Donde la pasión por la <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A017] via-[#f7cb52] to-[#D4A017]">Pesca Variada</span> se hace comunidad
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Únete a la mayor comunidad de pescadores de Argentina. Técnicas, capturas y piques en tiempo real. No solo pescamos, compartimos la verdad del río.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#comunidad" className="w-full sm:w-auto bg-[#D4A017] text-[#061322] px-8 py-3.5 rounded-md font-bold hover:bg-[#b88a12] transition-all text-center shadow-lg shadow-[#D4A017]/20 uppercase tracking-wider text-sm">
              Unirse a la Comunidad
            </a>
            <a href="#ecosistema" className="w-full sm:w-auto bg-gray-900/80 border border-gray-700/60 text-white px-8 py-3.5 rounded-md font-bold hover:bg-gray-800 transition-all text-center tracking-wider text-sm flex items-center justify-center gap-2">
              <Play size={16} className="text-[#D4A017]" /> Ver Últimos Piques
            </a>
          </div>
        </div>
      </section>

      {/* METRICAS DE MARKETING (PRUEBA SOCIAL) */}
      <section className="max-w-5xl mx-auto px-4 py-12 -mt-8 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#0b1f33]/90 border border-gray-800/80 rounded-xl p-6 shadow-2xl backdrop-blur-md text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-black text-[#D4A017]">+25.000</div>
            <div className="text-xs uppercase font-bold tracking-wider text-gray-400 mt-1">Me gusta TikTok</div>
          </div>
          <div className="border-l border-gray-800/60">
            <div className="text-2xl sm:text-3xl font-black text-[#D4A017]">+5.200</div>
            <div className="text-xs uppercase font-bold tracking-wider text-gray-400 mt-1">En Facebook</div>
          </div>
          <div className="border-l border-gray-800/60">
            <div className="text-2xl sm:text-3xl font-black text-[#D4A017]">+1.400</div>
            <div className="text-xs uppercase font-bold tracking-wider text-gray-400 mt-1">En Instagram</div>
          </div>
          <div className="border-l border-gray-800/60">
            <div className="text-2xl sm:text-3xl font-black text-[#D4A017]">+1.000</div>
            <div className="text-xs uppercase font-bold tracking-wider text-gray-400 mt-1">Suscriptores YT</div>
          </div>
        </div>
      </section>

      {/* GRILLA DE REDES SOCIALES TECNOLÓGICA Y LIMPIA */}
      <section id="comunidad" className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            SUMATE AL PUNTO DE ENCUENTRO
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* YOUTUBE */}
          <a href="https://www.youtube.com/@alpuntodepesca/shorts" target="_blank" rel="noopener noreferrer" className="bg-[#0b1f33]/30 border border-gray-800/60 rounded-2xl p-8 hover:border-yellow-500/40 hover:shadow-[0_0_30px_rgba(212,160,23,0.1)] transition-all group flex flex-col justify-between items-center text-center relative overflow-hidden">
            <div className="flex flex-col items-center z-10">
              <div className="w-24 h-24 text-yellow-500/10 group-hover:text-yellow-500/20 transition-colors absolute -top-4 -right-4 pointer-events-none">
                <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/>
                </svg>
              </div>
              <div className="text-yellow-500 mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 tracking-wide">YouTube</h3>
              <p className="text-xs text-gray-400 leading-relaxed px-2">Bitácoras completas de salidas y testeos.</p>
            </div>
            <div className="text-xs font-bold text-yellow-500 uppercase mt-8 tracking-wider group-hover:underline flex items-center gap-1.5 z-10">
              Ir al Canal <ExternalLink size={12} />
            </div>
          </a>

          {/* TIKTOK */}
          <a href="https://www.tiktok.com/@pescadeportiva32" target="_blank" rel="noopener noreferrer" className="bg-[#0b1f33]/30 border border-gray-800/60 rounded-2xl p-8 hover:border-[#25f4ee]/40 hover:shadow-[0_0_30px_rgba(37,244,238,0.08)] transition-all group flex flex-col justify-between items-center text-center relative overflow-hidden">
            <div className="flex flex-col items-center z-10">
              <div className="w-24 h-24 text-[#25f4ee]/5 group-hover:text-[#25f4ee]/10 transition-colors absolute -top-4 -right-4 pointer-events-none">
                <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.93.12 1.87.1 2.8-.07v3.74c-1.12.11-2.23.06-3.32-.2-.13 1.95-.08 3.91-.05 5.86-.02 2.27-.61 4.54-1.92 6.4-1.87 2.76-5.18 4.34-8.54 4.04-3.4-.14-6.58-2.31-7.85-5.46-1.44-3.37-.5-7.48 2.3-9.87 1.94-1.74 4.55-2.54 7.14-2.23v3.83c-1.39-.23-2.85.12-3.89 1.1-.98 1.02-1.33 2.53-.93 3.89.37 1.41 1.55 2.52 2.97 2.84 1.48.38 3.12-.13 4.12-1.27.7-.87.97-2 .94-3.11-.03-3.7-.02-7.39-.02-11.09z"/>
                </svg>
              </div>
              <div className="text-sky-400/90 group-hover:scale-110 transition-transform">
                <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.93.12 1.87.1 2.8-.07v3.74c-1.12.11-2.23.06-3.32-.2-.13 1.95-.08 3.91-.05 5.86-.02 2.27-.61 4.54-1.92 6.4-1.87 2.76-5.18 4.34-8.54 4.04-3.4-.14-6.58-2.31-7.85-5.46-1.44-3.37-.5-7.48 2.3-9.87 1.94-1.74 4.55-2.54 7.14-2.23v3.83c-1.39-.23-2.85.12-3.89 1.1-.98 1.02-1.33 2.53-.93 3.89.37 1.41 1.55 2.52 2.97 2.84 1.48.38 3.12-.13 4.12-1.27.7-.87.97-2 .94-3.11-.03-3.7-.02-7.39-.02-11.09z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 tracking-wide">TikTok</h3>
              <p className="text-xs text-gray-400 leading-relaxed px-2">Videos cortos, humor y tips rápidos de pesca.</p>
            </div>
            <div className="text-xs font-bold text-sky-400 uppercase mt-8 tracking-wider group-hover:underline flex items-center gap-1.5 z-10">
              Seguir <ExternalLink size={12} />
            </div>
          </a>

          {/* INSTAGRAM */}
          <a href="https://www.instagram.com/alpuntodepesca/" target="_blank" rel="noopener noreferrer" className="bg-[#0b1f33]/30 border border-gray-800/60 rounded-2xl p-8 hover:border-[#e1306c]/40 hover:shadow-[0_0_30px_rgba(225,48,108,0.08)] transition-all group flex flex-col justify-between items-center text-center relative overflow-hidden">
            <div className="flex flex-col items-center z-10">
              <div className="w-24 h-24 text-rose-500/5 group-hover:text-rose-500/10 transition-colors absolute -top-4 -right-4 pointer-events-none">
                <svg className="w-full h-full stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <div className="text-rose-400/90 group-hover:scale-110 transition-transform">
                <svg className="w-16 h-16 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 tracking-wide">Instagram</h3>
              <p className="text-xs text-gray-400 leading-relaxed px-2">Fotos de alta calidad e historias en vivo.</p>
            </div>
            <div className="text-xs font-bold text-rose-400 uppercase mt-8 tracking-wider group-hover:underline flex items-center gap-1.5 z-10">
              Ver Fotos <ExternalLink size={12} />
            </div>
          </a>

          {/* FACEBOOK */}
          <a href="https://www.facebook.com/alpuntodepesca/reels/" target="_blank" rel="noopener noreferrer" className="bg-[#0b1f33]/30 border border-gray-800/60 rounded-2xl p-8 hover:border-[#1877f2]/40 hover:shadow-[0_0_30px_rgba(24,119,242,0.08)] transition-all group flex flex-col justify-between items-center text-center relative overflow-hidden">
            <div className="flex flex-col items-center z-10">
              <div className="w-24 h-24 text-blue-500/5 group-hover:text-blue-500/10 transition-colors absolute -top-4 -right-4 pointer-events-none">
                <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <div className="text-blue-400/90 group-hover:scale-110 transition-transform">
                <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 tracking-wide">Facebook</h3>
              <p className="text-xs text-gray-400 leading-relaxed px-2">Comunidad activa y debates de pesca en general.</p>
            </div>
            <div className="text-blue-400 uppercase mt-8 tracking-wider group-hover:underline flex items-center gap-1.5 z-10">
              Sumarse <ExternalLink size={12} />
            </div>
          </a>

        </div>
      </section>

      {/* HUB DE CONTENIDO (ECOSISTEMA DE VALOR) */}
      <section id="ecosistema" className="max-w-6xl mx-auto px-4 py-16 border-t border-gray-900/60">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-xs font-bold text-[#D4A017] uppercase tracking-widest mb-2">Ecosistema Digital</h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-white uppercase">¿Qué aportamos al pescador?</p>
          </div>
          <p className="text-sm text-gray-400 max-w-md">
            No vendemos humo. Subimos contenido real del Paraná y zonas clave para que sepas qué llevar y cómo pescar.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0b1f33]/20 border border-gray-800/80 rounded-xl p-6 hover:bg-[#0b1f33]/40 transition-colors">
            <div className="text-[#D4A017] mb-4"><Video size={24} /></div>
            <h3 className="text-lg font-bold text-white mb-2">Técnicas y Carnadas</h3>
            <p className="text-sm text-gray-400 leading-relaxed">Explicamos el armado de líneas eficaces y la preparación de cebos ideales para cada especie de río.</p>
          </div>

          <div className="bg-[#0b1f33]/20 border border-gray-800/80 rounded-xl p-6 hover:bg-[#0b1f33]/40 transition-colors">
            <div className="text-[#D4A017] mb-4"><Users size={24} /></div>
            <h3 className="text-lg font-bold text-white mb-2">Jornadas en Tiempo Real</h3>
            <p className="text-sm text-gray-400 leading-relaxed">Te mostramos el pique tal cual es: con días excelentes y días duros. Honestidad ante todo.</p>
          </div>

          <div className="bg-[#0b1f33]/20 border border-gray-800/80 rounded-xl p-6 hover:bg-[#0b1f33]/40 transition-colors">
            <div className="text-[#D4A017] mb-4"><Shield size={24} /></div>
            <h3 className="text-lg font-bold text-white mb-2">Pesca Responsable</h3>
            <p className="text-sm text-gray-400 leading-relaxed">Fomentamos el cuidado de los ecosistemas fluviales, las medidas mínimas y la devolución.</p>
          </div>
        </div>
      </section>

      {/* BLOQUE DINÁMICO: ESTADO DEL PIQUE */}
      <section id="informes" className="max-w-4xl mx-auto px-4 py-8 mb-12">
        <div className="bg-gradient-to-r from-[#0b1f33] to-[#102d4a] border border-[#D4A017]/30 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 text-gray-800/10 transform translate-x-10 -translate-y-10 pointer-events-none font-black text-9xl uppercase">Río</div>
          <div className="relative z-10">
            <span className="text-[10px] font-bold text-[#D4A017] uppercase tracking-widest bg-[#D4A017]/10 px-2.5 py-1 rounded">Estado del agua</span>
            <h3 className="text-xl font-bold text-white mt-3 uppercase tracking-wide">¿Querés saber cómo viene el pique esta semana?</h3>
            <p className="text-sm text-gray-400 mt-1 max-w-lg">Próximamente habilitaremos alertas de WhatsApp gratuitas para avisar cuándo el río está en su punto justo.</p>
          </div>
          <button className="w-full md:w-auto bg-gray-900/60 text-gray-500 text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg border border-gray-800 cursor-not-allowed whitespace-nowrap">
            Próximamente
          </button>
        </div>
      </section>

      {/* BARRA INFERIOR DE MARKETING EXCLUSIVA: TICKER EN TIEMPO REAL */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/90 text-xs text-white border-t border-gray-800 h-10 flex items-center overflow-hidden z-50 backdrop-blur-sm">
        <div className="bg-[#D4A017] text-black font-black px-4 h-full flex items-center uppercase tracking-wider animate-pulse shrink-0">
          Live Piques
        </div>
        <div className="w-full overflow-hidden relative flex items-center">
          <div className="animate-[marquee_25s_linear_infinite] whitespace-nowrap flex gap-12 font-medium tracking-wide text-gray-300">
            <span>🌊 <strong>CORRIENTES:</strong> Piques Dorados - <span className="text-green-400 font-bold">LIVE</span></span>
            <span>0🎣 <strong>PARANÁ:</strong> Estado del Río: Óptimo</span>
            <span>🛶 <strong>CONSEJO DE LA SEMANA:</strong> Utilizar líneas de flote con carnada blanca para la variedad nocturna</span>
            <span>🌊 <strong>CORRIENTES:</strong> Piques Dorados - <span className="text-green-400 font-bold">LIVE</span></span>
            <span>🎣 <strong>PARANÁ:</strong> Estado del Río: Óptimo</span>
          </div>
        </div>
      </div>

    </div>
  );
}