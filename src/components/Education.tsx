import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      period: '2020 - 2024',
      degree: 'Bacharelado em Ciência da Computação',
      institution: 'Universidade Federal',
      description: 'Formação completa com foco em desenvolvimento de software, algoritmos, estruturas de dados e engenharia de software.',
      highlights: ['TCC em Machine Learning', 'Monitor de Programação Web', 'Membro do PET Computação'],
    },
    {
      period: '2018 - 2020',
      degree: 'Técnico em Informática',
      institution: 'Instituto Federal',
      description: 'Formação técnica com ênfase em desenvolvimento de sistemas, redes de computadores e banco de dados.',
      highlights: ['Desenvolvimento Web', 'Redes e Segurança', 'Banco de Dados'],
    },
  ];

  const courses = [
    { name: 'Full Stack Web Development', platform: 'Rocketseat', hours: '120h' },
    { name: 'AWS Cloud Practitioner', platform: 'AWS', hours: '40h' },
    { name: 'React - The Complete Guide', platform: 'Udemy', hours: '48h' },
    { name: 'Docker e Kubernetes', platform: 'Alura', hours: '60h' },
    { name: 'Python para Data Science', platform: 'Coursera', hours: '36h' },
  ];

  return (
    <section id="education" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Educação</h2>
          <div className="w-20 h-1 bg-white mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Academic Education */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <GraduationCap className="text-white" size={28} />
              <h3 className="text-2xl font-semibold text-white">Formação Acadêmica</h3>
            </motion.div>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l-2 border-gray-700"
                >
                  <div className="absolute left-[-9px] top-0 w-4 h-4 bg-white rounded-full"></div>
                  <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                    <span className="text-sm text-gray-400 font-medium">{edu.period}</span>
                    <h4 className="text-xl font-semibold text-white mt-2">{edu.degree}</h4>
                    <p className="text-gray-300 mt-1">{edu.institution}</p>
                    <p className="text-gray-400 mt-3 text-sm leading-relaxed">{edu.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 bg-gray-800 text-gray-300 rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <BookOpen className="text-white" size={28} />
              <h3 className="text-2xl font-semibold text-white">Cursos Complementares</h3>
            </motion.div>

            <div className="space-y-4">
              {courses.map((course, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-900 p-5 rounded-lg border border-gray-800 hover:border-gray-600 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Award className="text-gray-400 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="text-white font-medium">{course.name}</h4>
                        <p className="text-gray-400 text-sm mt-1">{course.platform}</p>
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">{course.hours}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-8 bg-gray-900/50 p-6 rounded-lg border border-gray-800"
            >
              <p className="text-gray-400 text-sm text-center">
                <span className="text-white font-semibold">+500 horas</span> em cursos e certificações
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
