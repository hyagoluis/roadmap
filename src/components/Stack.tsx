import { motion } from 'framer-motion';

const stackItems = [
  {
    name: 'AWS',
    icon: '☁️',
    description: 'Cloud Computing',
    level: 'Aprendendo',
  },
  {
    name: 'Linux',
    icon: '🐧',
    description: 'Sistemas Operacionais',
    level: 'Intermediário',
  },
  {
    name: 'Git',
    icon: '🔀',
    description: 'Controle de Versão',
    level: 'Intermediário',
  },
  {
    name: 'GitHub',
    icon: '🐙',
    description: 'Repositório & Colaboração',
    level: 'Intermediário',
  },
  {
    name: 'MySQL',
    icon: '🐬',
    description: 'Banco de Dados Relacional',
    level: 'Básico',
  },
  {
    name: 'SQL',
    icon: '🗃️',
    description: 'Linguagem de Consulta',
    level: 'Básico',
  },
];

const levelColor: Record<string, string> = {
  'Aprendendo': 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10',
  'Intermediário': 'text-blue-400 border-blue-400/30 bg-blue-400/10',
  'Básico': 'text-gray-400 border-gray-400/30 bg-gray-400/10',
};

const Stack = () => {
  return (
    <section id="stack" className="py-28 bg-black relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-white/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-gray-500 text-xs tracking-[0.3em] uppercase font-mono mb-8"
        >
          — TECNOLOGIAS & FERRAMENTAS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-black text-white mb-4 leading-tight"
          style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontFamily: 'serif' }}
        >
          Stack
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-base mb-16 max-w-lg"
        >
          As ferramentas que uso e estudo no dia a dia para construir e manter infraestruturas.
        </motion.p>

        {/* Stack grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stackItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group bg-white/3 border border-white/8 rounded-2xl p-6 hover:border-white/20 hover:bg-white/6 transition-all cursor-default"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-white font-bold text-xl mb-1">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{item.description}</p>
              <span className={`text-xs px-3 py-1 rounded-full border font-medium ${levelColor[item.level]}`}>
                {item.level}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Objective banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 bg-white/4 border border-white/10 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <p className="text-gray-500 text-xs tracking-widest uppercase font-mono mb-2">Objetivo de carreira</p>
            <h3 className="text-white text-xl font-bold">DevOps Engineer</h3>
            <p className="text-gray-400 text-sm mt-1">
              Combinando Redes + Cloud + Automação para entregar infraestrutura de alto nível.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            {['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300 text-xs">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stack;
