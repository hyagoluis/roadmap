import { motion } from 'framer-motion';

const experiences = [
  {
    year: '2026',
    label: 'atual — onde estou agora',
    company: 'RedHosting',
    role: 'Technical Support Assistant Trainee',
    roleColor: 'text-gray-300',
    period: 'Abr/2026 → Momento',
    type: 'Freelance · Remoto',
    description:
      'Atuo no atendimento inicial ao cliente, sendo responsável pela análise, registro e priorização dos chamados recebidos. Classifico as demandas de acordo com urgência e impacto, oriento os clientes em soluções mais simples e encaminho para a equipe técnica quando necessário, acompanhando o andamento de cada caso.',
    tags: ['Suporte Técnico', 'Infraestrutura', 'Atendimento ao Cliente'],
  },
  {
    year: '2024',
    label: '2 anos de aprendizado',
    company: 'Grupo Farias',
    role: 'Assistente de TI N1',
    roleColor: 'text-gray-300',
    period: 'Mai/2024 → Abr/2026',
    type: 'Aprendiz · Presencial',
    description:
      'Atuei no suporte técnico N1 aos usuários, realizando instalação, configuração e manutenção de computadores, impressoras e sistemas Windows. Utilizei ferramentas como GLPI e KanbanFlow para gerenciamento de chamados, além de prestar suporte ao Office 365 e demais softwares internos. Realizei simples monitoramentos de redes locais e ambientes via Zabbix, garantindo disponibilidade e desempenho dos serviços críticos. Também atuei na configuração de telefonia IP, manutenção preventiva/corretiva de equipamentos e gerenciamento de usuários e acessos via Active Directory.',
    tags: ['GLPI', 'Zabbix', 'Active Directory', 'Office 365', 'Windows', 'Telefonia IP'],
  },
];

const Career = () => {
  return (
    <section id="carreira" className="py-28 bg-[#080808] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-white/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-gray-500 text-xs tracking-[0.3em] uppercase font-mono mb-8"
        >
          — EXPERIÊNCIA PROFISSIONAL
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-black text-white mb-4 leading-tight"
          style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontFamily: 'serif' }}
        >
          Carreira
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-base mb-20 max-w-lg"
        >
          Cada experiência moldou quem sou hoje como profissional de TI.
        </motion.p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[28px] top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent md:left-[52px]" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative flex gap-8 md:gap-16"
              >
                {/* Year dot */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-14 h-14 rounded-full border border-white/20 bg-black flex items-center justify-center z-10">
                    <span className="text-white text-xs font-bold">{exp.year}</span>
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 bg-white/4 border border-white/8 rounded-2xl p-7 hover:border-white/15 transition-all">
                  <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                    <div>
                      <p className="text-gray-500 text-xs tracking-widest uppercase font-mono mb-1">{exp.label}</p>
                      <h3 className="text-white text-2xl font-bold">{exp.company}</h3>
                      <p className={`text-sm font-medium mt-1 ${exp.roleColor}`}>{exp.role}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-gray-500 text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 block mb-1">
                        {exp.period}
                      </span>
                      <span className="text-gray-600 text-xs">{exp.type}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{exp.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 bg-white/5 text-gray-400 border border-white/10 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <p className="text-gray-500 text-xs tracking-[0.3em] uppercase font-mono mb-8">— FORMAÇÃO ACADÊMICA</p>
          <div className="bg-white/4 border border-white/8 rounded-2xl p-7 hover:border-white/15 transition-all max-w-2xl">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <p className="text-gray-500 text-xs tracking-widest uppercase font-mono mb-1">em andamento</p>
                <h3 className="text-white text-xl font-bold">Técnico em Redes de Computadores</h3>
                <p className="text-gray-400 text-sm mt-1">Cruzeiro do Sul</p>
              </div>
              <span className="text-gray-500 text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1">
                2026 → 2027
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Career;
