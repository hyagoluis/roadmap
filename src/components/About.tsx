import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="sobre" className="py-28 bg-black relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-gray-500 text-xs tracking-[0.3em] uppercase font-mono mb-8"
        >
          — QUEM ESTÁ POR TRÁS
        </motion.p>

        {/* Big heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-4"
        >
          <h2 className="font-black text-white leading-tight" style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontFamily: 'serif' }}>
            Pequeno gafanhoto
          </h2>
          <h2 className="font-black leading-tight" style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontFamily: 'Georgia, serif', fontWeight: 400 }}>
            <span className="text-gray-400 italic">crescendo com propósito.</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-base max-w-lg mb-20"
        >
          Tecnologia disciplinada, foco em aprender e entregar valor real — não só teoria.
        </motion.p>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-white/90 text-lg leading-relaxed font-light">
              Sou apenas um <span className="text-white font-semibold">pequeno gafanhoto</span> começando a caminhar pela
              área de Tecnologia da Informação, apaixonado pela tecnologia desde o primeiro contato com{' '}
              <span className="text-white font-semibold">10 anos de idade</span>.
            </p>

            <p className="text-gray-400 text-base leading-relaxed">
              Minha jornada de estudos começou aos <strong className="text-white">15 anos</strong>, onde tive a primeira
              oportunidade de trabalhar como <strong className="text-white">Jovem Aprendiz</strong> na área de TI em minha
              cidade natal, Goiás. Foi lá que me apaixonei de vez pela profissão.
            </p>

            <p className="text-gray-400 text-base leading-relaxed">
              Comecei a estudar <strong className="text-white">redes</strong> pela curiosidade de entender como funcionam
              por dentro o Wi-Fi, Bluetooth e principalmente os roteadores. Ao aprofundar os estudos em redes, descobri
              o universo de <strong className="text-white">Cloud Computing</strong>, onde passei a estudar as duas áreas
              de forma dedicada.
            </p>

            <p className="text-gray-400 text-base leading-relaxed">
              Hoje, meu objetivo é unir esses conhecimentos e me tornar um{' '}
              <strong className="text-white">DevOps Engineer</strong> — conectando infraestrutura, automação e
              desenvolvimento de ponta a ponta.
            </p>

            <p className="text-gray-400 text-sm italic">
              Mais do que estudar tecnologia — quero construir soluções que funcionam de verdade.
            </p>
          </motion.div>

          {/* Photo + badges */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <img
                src="/images/hyago.jpg"
                alt="Hyago Luis"
                className="w-full object-cover object-top"
                style={{ maxHeight: '520px' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Overlay badge */}
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-white text-xs font-medium uppercase tracking-wider">Disponível p/ oportunidades</span>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white/60 text-xs tracking-widest uppercase">HYAGO LUIS / 2026 &nbsp;·&nbsp; TBT-GO</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
