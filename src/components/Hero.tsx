import { motion } from 'framer-motion';
import { MapPin, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date().toLocaleTimeString('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
      });
      setTime(now + ' BRT');
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-black overflow-hidden">
      {/* Glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/3 rounded-full blur-[120px]" />
      </div>

      {/* Top bar info */}
      <div className="relative z-10 flex items-center justify-between px-8 pt-28 pb-6 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2"
        >
          <span className="text-gray-500 text-xs tracking-[0.25em] uppercase font-medium">
            — PORTFÓLIO · MMXXVI
          </span>
          <div className="flex items-center gap-2 bg-white/8 border border-white/10 rounded-full px-4 py-2 w-fit">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-white text-xs font-medium tracking-wider uppercase">Disponível · Em busca de oportunidades</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:flex flex-col items-end gap-1"
        >
          <span className="text-gray-400 text-xs tracking-widest uppercase flex items-center gap-1">
            <MapPin size={12} /> GOIÁS · GO — BRASIL
          </span>
          <span className="text-gray-500 text-xs">● {time}</span>
        </motion.div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-8">
        <div className="grid lg:grid-cols-2 gap-12 w-full items-center">
          {/* Left - Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-500 text-sm tracking-widest uppercase mb-6 font-mono"
            >
              Nº 01 — ANALISTA · REDES · SUPORTE
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-black leading-none mb-2"
            >
              <span className="text-white" style={{ fontSize: 'clamp(60px, 10vw, 110px)', fontFamily: 'serif' }}>
                Hyago
              </span>
            </motion.h1>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="font-black leading-none mb-8"
            >
              <span
                className="text-gray-400 italic"
                style={{ fontSize: 'clamp(50px, 9vw, 100px)', fontFamily: 'Georgia, serif', fontWeight: 400 }}
              >
                Luis.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-2">
                <span className="text-white text-sm font-semibold">Analista de TI</span>
                <span className="text-gray-400 text-xs">Iniciante</span>
              </div>
              <span className="text-gray-500 text-sm">— hoje na RedHosting · aprendiz no Grupo Farias</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="text-gray-400 text-base leading-relaxed max-w-xl"
            >
              Apaixonado por tecnologia desde os <span className="text-white font-semibold">10 anos de idade</span>.
              Hoje, com experiência em suporte técnico, redes e infraestrutura, caminhando rumo a me tornar um{' '}
              <span className="text-white font-semibold">DevOps Engineer</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex gap-4 mt-8"
            >
              <a
                href="#sobre"
                onClick={(e) => { e.preventDefault(); document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="px-7 py-3 bg-white text-black rounded-full font-semibold text-sm hover:bg-gray-200 transition-all"
              >
                Conhecer minha história
              </a>
              <a
                href="https://wa.me/5562984718405"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 border border-white/20 text-white rounded-full font-semibold text-sm hover:border-white/50 transition-all"
              >
                Entrar em contato
              </a>
            </motion.div>
          </div>

          {/* Right - Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              {/* Photo frame */}
              <div className="relative w-[340px] h-[440px] rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="/images/hyago.jpg"
                  alt="Hyago Luis"
                  className="w-full h-full object-cover object-top"
                />
                {/* Photo overlay tags */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-white text-xs font-medium">Disponível · 2026</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-2">
                  <p className="text-white text-xs font-medium">RedHosting · Freelance</p>
                </div>
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-2">
                  <p className="text-white text-xs font-medium">Grupo Farias · Aprendiz</p>
                </div>
              </div>

              {/* Decorative corner lines */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-lg" />
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-lg" />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-white/30 rounded-bl-lg" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-white/30 rounded-br-lg" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <button
          onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}
          className="text-gray-600 hover:text-gray-400 transition-colors animate-bounce"
        >
          <ChevronDown size={28} />
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
