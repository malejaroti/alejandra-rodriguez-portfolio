'use client'

import { motion } from 'framer-motion'
import { Users, Target, Zap, BookOpen, Trophy } from 'lucide-react'

const Management = () => {
  const initiatives = [
    {
      icon: Users,
      title: 'Agile Leadership',
      stats: ['15+ Retrospectives', 'Agile Taskforce Lead', 'Cross-team Workshops'],
      description: 'Led 15+ sprint retrospectives at LivaNova, driving continuous improvement across engineering teams. Founded and managed Agile Taskforce to promote best practices and coaching.',
      color: 'primary',
    },
    {
      icon: Target,
      title: 'Program Design & Strategy',
      stats: ['OKRs Implementation', 'Pilot Programs', 'Partnership Development'],
      description: 'Implemented OKRs framework at Techdalo, designed pilot programs for tech education initiatives, and developed strategic partnerships with government institutions.',
      color: 'accent',
    },
    {
      icon: Trophy,
      title: 'Event Organization',
      stats: ['Girls Day Event', '7-person Team Lead', 'Enactus Summit'],
      description: 'Organized Girls Day for STEM career awareness with 100+ participants. Led 7-person team for Summer Fest featuring workshops and networking. Coordinated Enactus Summit bringing together 5+ social venture teams.',
      color: 'teal',
    },
    {
      icon: BookOpen,
      title: 'Facilitation & Training',
      stats: ['AJSmart Certified', 'Design Thinking', 'Systems Thinking'],
      description: 'AJSmart certified in agile coaching and retrospectives. Facilitated Design Thinking workshops and Systems Thinking sessions to help teams solve complex problems.',
      color: 'pink',
    },
    {
      icon: Zap,
      title: 'Hackathon Innovator',
      stats: ['3x START HACK', 'Food Waste Solution', 'Health Tech'],
      description: '3-time START HACK participant. Developed solutions for food waste reduction, financial inclusion for vulnerable populations, and accessible health technology.',
      color: 'primary',
    },
  ]

  return (
    <section id="management" className="py-20 relative">
      <div className="absolute inset-0 -z-10 gradient-bg-pink"></div>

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
            className="text-5xl md:text-6xl font-bold mb-4 gradient-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Leadership & Management
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Driving organizational excellence through agile methodologies, strategic thinking, and collaborative leadership.
          </motion.p>
        </div>

        {/* Initiative Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initiatives.map((initiative, index) => {
            const IconComponent = initiative.icon
            const borderClass = {
              primary: 'card-border-primary',
              accent: 'card-border-accent',
              teal: 'card-border-teal',
              pink: 'card-border-pink',
            }[initiative.color]

            return (
              <motion.div
                key={initiative.title}
                className={`card-base ${borderClass} bg-white/50 backdrop-blur-sm hover-lift`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <motion.div
                  className={`p-3 rounded-lg w-fit mb-4 ${
                    initiative.color === 'primary'
                      ? 'bg-primary-100'
                      : initiative.color === 'accent'
                      ? 'bg-accent-100'
                      : initiative.color === 'teal'
                      ? 'bg-teal-100'
                      : 'bg-pink-100'
                  }`}
                  whileHover={{ scale: 1.1, rotate: 10 }}
                >
                  <IconComponent
                    className={`w-6 h-6 ${
                      initiative.color === 'primary'
                        ? 'text-primary-600'
                        : initiative.color === 'accent'
                        ? 'text-accent-600'
                        : initiative.color === 'teal'
                        ? 'text-teal-600'
                        : 'text-pink-600'
                    }`}
                  />
                </motion.div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">{initiative.title}</h3>

                <div className="flex flex-wrap gap-2 mb-4">
                  {initiative.stats.map((stat) => (
                    <span
                      key={stat}
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        initiative.color === 'primary'
                          ? 'badge-primary'
                          : initiative.color === 'accent'
                          ? 'badge-accent'
                          : initiative.color === 'teal'
                          ? 'badge-teal'
                          : 'badge-pink'
                      }`}
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed">{initiative.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Impact Stats */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[
            { number: '15+', label: 'Sprint Retrospectives Led' },
            { number: '7', label: 'Person Team Managed' },
            { number: '100+', label: 'People Influenced' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              className="text-center p-8 bg-white/50 backdrop-blur-sm rounded-2xl border-2 border-primary-200 hover-lift"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-5xl font-bold gradient-text mb-2">{stat.number}</div>
              <p className="text-gray-700 font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Management
