'use client'

import { motion } from 'framer-motion'
import { Code2, Database, Cpu, Cloud } from 'lucide-react'

const Technology = () => {
  const technologies = [
    {
      icon: Cpu,
      title: 'Embedded Systems',
      company: 'LivaNova',
      description: 'C++ development for heart-lung machines, sensor integration on ARM microcontrollers, MISRA compliance, firmware optimization for medical devices.',
      skills: ['C++', 'ARM Architecture', 'MISRA C', 'Medical Devices', 'Firmware'],
      color: 'primary',
    },
    {
      icon: Code2,
      title: 'Full-Stack Web Development',
      company: 'Ironhack & Projects',
      description: 'MERN & PERN stacks with React, TypeScript, Node.js, MongoDB, PostgreSQL. Developed timeline app (Ironhack winner), product catalog with admin dashboard, and Fundaciones Colombia platform.',
      skills: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'Next.js'],
      color: 'accent',
    },
    {
      icon: Cloud,
      title: 'Cloud Architecture',
      company: 'IBM',
      description: 'Cloud solutions and enterprise architecture for Latin American clients. Designed scalable systems for enterprise applications.',
      skills: ['AWS', 'IBM Cloud', 'Docker', 'Kubernetes', 'Microservices'],
      color: 'teal',
    },
    {
      icon: Database,
      title: 'Dev Tools & Practices',
      company: 'Cross-functional',
      description: 'Git version control, Jenkins CI/CD pipelines, agile development workflows, TDD, design patterns, system architecture.',
      skills: ['Git', 'Jenkins', 'Docker', 'Testing', 'Agile', 'Design Patterns'],
      color: 'pink',
    },
  ]

  const skillBadges = [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'C++',
    'Python',
    'MongoDB',
    'PostgreSQL',
    'Docker',
    'Git',
    'Jenkins',
    'AWS',
    'REST APIs',
  ]

  return (
    <section id="technology" className="py-20 relative">
      <div className="absolute inset-0 -z-10 gradient-bg"></div>

      <motion.div
        className="container-custom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-4 gradient-text-accent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Technology & Engineering
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            From embedded systems to full-stack web development, combining strong technical foundations with modern architecture.
          </motion.p>
        </div>

        {/* Technology Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {technologies.map((tech, index) => {
            const IconComponent = tech.icon
            const borderClass = {
              primary: 'card-border-primary',
              accent: 'card-border-accent',
              teal: 'card-border-teal',
              pink: 'card-border-pink',
            }[tech.color]

            return (
              <motion.div
                key={tech.title}
                className={`card-base ${borderClass} bg-white/50 backdrop-blur-sm hover-lift`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <motion.div
                    className={`p-3 rounded-lg ${
                      tech.color === 'primary'
                        ? 'bg-primary-100'
                        : tech.color === 'accent'
                        ? 'bg-accent-100'
                        : tech.color === 'teal'
                        ? 'bg-teal-100'
                        : 'bg-pink-100'
                    }`}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                  >
                    <IconComponent
                      className={`w-6 h-6 ${
                        tech.color === 'primary'
                          ? 'text-primary-600'
                          : tech.color === 'accent'
                          ? 'text-accent-600'
                          : tech.color === 'teal'
                          ? 'text-teal-600'
                          : 'text-pink-600'
                      }`}
                    />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{tech.title}</h3>
                    <p className="text-sm text-gray-500 font-semibold">{tech.company}</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">{tech.description}</p>
                <div className="flex flex-wrap gap-2">
                  {tech.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`${
                        tech.color === 'primary'
                          ? 'badge-primary'
                          : tech.color === 'accent'
                          ? 'badge-accent'
                          : tech.color === 'teal'
                          ? 'badge-teal'
                          : 'badge-pink'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 border-2 border-primary-200"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Technical Skills</h3>
          <div className="flex flex-wrap gap-3">
            {skillBadges.map((skill) => (
              <motion.span
                key={skill}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-accent-100 text-gray-800 font-semibold text-sm hover:shadow-lg"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Technology
