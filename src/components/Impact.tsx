'use client'

import { motion } from 'framer-motion'
import { Heart, Lightbulb, Users, Globe, BookMarked, Target } from 'lucide-react'

const Impact = () => {
  const initiatives = [
    {
      icon: Heart,
      title: 'Techdalo',
      description: 'Co-founded and led IT education program providing free coding bootcamp for underprivileged Colombian youth. Mentored 15+ students, helping them transition into tech careers and break cycles of poverty.',
      achievements: ['15+ Students Mentored', 'Free Bootcamp', 'Career Transition Support'],
      color: 'primary',
    },
    {
      icon: Globe,
      title: 'Enactus Colombia',
      description: 'Helped launch Enactus Colombia social enterprise initiative. Supported 5 social venture teams in developing scalable solutions for education, healthcare, and environmental challenges.',
      achievements: ['5 Venture Teams', 'National Launch', 'Social Enterprise Focus'],
      color: 'accent',
    },
    {
      icon: Lightbulb,
      title: 'Anuiki',
      description: 'Founded social startup providing English language education for Colombian educators. Mission to empower teachers to better serve their students through improved English proficiency.',
      achievements: ['Founder', 'Teacher Empowerment', 'Language Access'],
      color: 'teal',
    },
    {
      icon: Users,
      title: 'Women Techmakers Ambassador',
      description: 'Google Women Techmakers Ambassador promoting diversity and inclusion in tech. Organized workshops, mentored women entering tech, and advocated for equal opportunities in engineering.',
      achievements: ['Google Ambassador', 'Mentorship', 'Workshops & Events'],
      color: 'pink',
    },
    {
      icon: BookMarked,
      title: 'ReDI School Python Teacher',
      description: 'Taught Python programming to children with migration backgrounds, empowering vulnerable youth with in-demand tech skills. Created inclusive learning environment fostering confidence and capability.',
      achievements: ['Python Education', 'Vulnerable Youth', 'Tech Access'],
      color: 'primary',
    },
    {
      icon: Target,
      title: 'Climate & Community Work',
      description: 'Active contributor to Tierra Grata Foundation and Comuna Project focusing on sustainable development in Colombia. Climate Fresk facilitator educating communities about climate change. STEM career workshops for girls.',
      achievements: ['Sustainability', 'Climate Action', 'Gender Equity'],
      color: 'accent',
    },
  ]

  return (
    <section id="impact" className="py-20 relative">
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
            Social Impact
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Using technology and leadership to create meaningful change for underprivileged communities, particularly in Colombia. Education, sustainability, and equity at the heart of everything.
          </motion.p>
        </div>

        {/* Impact Cards */}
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

                <h3 className="text-2xl font-bold text-gray-900 mb-3">{initiative.title}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{initiative.description}</p>

                <div className="flex flex-wrap gap-2">
                  {initiative.achievements.map((achievement) => (
                    <span
                      key={achievement}
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        initiative.color === 'primary'
                          ? 'badge-primary'
                          : initiative.color === 'accent'
                          ? 'badge-accent'
                          : initiative.color === 'teal'
                          ? 'badge-teal'
                          : 'badge-pink'
                      }`}
                    >
                      {achievement}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Closing Message */}
        <motion.div
          className="mt-16 text-center p-12 bg-gradient-to-r from-primary-100 to-accent-100 rounded-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-xl text-gray-800 font-semibold max-w-2xl mx-auto">
            "Technology is a tool for good. I'm committed to using my engineering skills and leadership to create opportunities for those who face barriers to education and employment. Together, we can build a more inclusive, sustainable future."
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Impact
