import { motion } from 'framer-motion';
import { ExternalLink, Calendar, Building2 } from 'lucide-react';

const certificates = [
  {
    title: 'Gestão de Infraestrutura de TI',
    issuer: 'FIAP',
    date: 'Mai/2026',
    credential: 'eca73685b2af7c52c8ffa1fcf2c4397e',
    skills: ['Gestão de TI'],
    icon: '🏛️',
    link: '#',
  },
  {
    title: 'Lifelong Learning 2025',
    issuer: 'Certiprof',
    date: 'Out/2025',
    credential: null,
    skills: ['Aprendizado Contínuo'],
    icon: '📚',
    link: '#',
  },
  {
    title: 'Introduction to the Linux Operating System',
    issuer: 'DIO',
    date: 'Out/2025',
    credential: 'I6TQBYGL',
    skills: ['Linux'],
    icon: '🐧',
    link: '#',
  },
  {
    title: 'Introduction to PowerShell',
    issuer: 'Microsoft',
    date: 'Out/2025',
    credential: null,
    skills: ['Windows PowerShell'],
    icon: '🪟',
    link: '#',
  },
  {
    title: 'Versionamento de Código com Git e Github',
    issuer: 'DIO',
    date: 'Out/2025',
    credential: null,
    skills: ['Git', 'GitHub'],
    icon: '🔀',
    link: '#',
  },
  {
    title: 'Python Start',
    issuer: 'Asimov Academy',
    date: 'Dez/2024',
    credential: '8725bb4f-09b9-4e83-8f90-210d7ddbcdc0',
    skills: ['Python'],
    icon: '🐍',
    link: '#',
  },
  {
    title: 'Grafana: Dashboards Gerenciais + Monitoramento',
    issuer: 'Udemy',
    date: 'Out/2025',
    credential: 'UC-a8fdc516-43ec-42ba-83be-6cdfe415837e',
    skills: ['SQL', 'Análise de dados', 'Grafana'],
    icon: '📊',
    link: '#',
  },
  {
    title: 'Boas Práticas de Cibersegurança (Cybersecurity Awareness)',
    issuer: 'IBSEC - Instituto Brasileiro de Cibersegurança',
    date: 'Out/2025',
    expires: 'Out/2028',
    credential: '#9705bb1bb5465ca7',
    skills: ['Segurança da Informação'],
    icon: '🔐',
    link: '#',
  },
  {
    title: 'Multicloud Network Associate',
    issuer: 'Aviatrix',
    date: 'Set/2025',
    expires: 'Set/2028',
    credential: null,
    skills: ['Computação em Nuvem'],
    icon: '☁️',
    link: '#',
  },
  {
    title: 'Linux Unhatched',
    issuer: 'Cisco',
    date: '2025',
    credential: null,
    skills: ['Linux', 'Redes'],
    icon: '🔴',
    link: '#',
  },
];

const Certificates = () => {
  return (
    <section id="certificados" className="py-28 bg-[#080808] relative overflow-hidden">
      <div className="absolute right-1/4 top-20 w-80 h-80 bg-white/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-gray-500 text-xs tracking-[0.3em] uppercase font-mono mb-8"
        >
          — CERTIFICAÇÕES & CURSOS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-black text-white mb-4 leading-tight"
          style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontFamily: 'serif' }}
        >
          Certificados
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-base mb-16 max-w-lg"
        >
          Aprendizado contínuo e validação de conhecimentos em tecnologia.
        </motion.p>

        {/* Counter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-8 mb-12"
        >
          <div className="text-center">
            <p className="text-4xl font-black text-white">{certificates.length}+</p>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Certificados</p>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <p className="text-4xl font-black text-white">5+</p>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Plataformas</p>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <p className="text-4xl font-black text-white">2024</p>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Desde</p>
          </div>
        </motion.div>

        {/* Certificates list */}
        <div className="space-y-3">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group bg-white/3 border border-white/8 rounded-xl px-6 py-5 hover:border-white/18 hover:bg-white/5 transition-all"
            >
              <div className="flex items-start gap-5">
                {/* Icon */}
                <div className="text-2xl flex-shrink-0 w-10 text-center mt-0.5">{cert.icon}</div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <h3 className="text-white font-semibold text-base leading-snug">{cert.title}</h3>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span className="flex items-center gap-1 text-gray-500 text-xs">
                          <Building2 size={11} /> {cert.issuer}
                        </span>
                        <span className="flex items-center gap-1 text-gray-500 text-xs">
                          <Calendar size={11} /> {cert.date}
                          {'expires' in cert && cert.expires ? ` · Expira ${cert.expires}` : ''}
                        </span>
                      </div>
                    </div>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-white flex items-center gap-1 text-xs flex-shrink-0"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  {/* Skills + Credential */}
                  <div className="flex items-center gap-3 mt-3 flex-wrap">
                    {cert.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 bg-white/5 text-gray-400 border border-white/10 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {cert.credential && (
                      <span className="text-gray-600 text-xs font-mono ml-auto">
                        ID: {cert.credential.length > 24 ? cert.credential.substring(0, 24) + '…' : cert.credential}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
