'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-white/50 to-primary-50 border-t border-primary-200 py-12">
      <motion.div
        className="container-custom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-2">Alejandra Rodriguez</h3>
            <p className="text-gray-600">Engineer. Builder. Changemaker.</p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#technology" className="hover:text-primary-600 transition-colors">Technology</a></li>
              <li><a href="#management" className="hover:text-primary-600 transition-colors">Leadership</a></li>
              <li><a href="#impact" className="hover:text-primary-600 transition-colors">Impact</a></li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-bold text-gray-900 mb-4">Connect</h4>
            <div className="flex gap-4">
              <motion.a
                href="https://github.com/malejaroti"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-200 text-gray-800 hover:bg-primary-500 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/alejandra-rodriguez-engineer"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-200 text-gray-800 hover:bg-blue-500 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="mailto:alejandra@example.com"
                className="p-3 rounded-full bg-gray-200 text-gray-800 hover:bg-accent-500 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-8 text-center text-gray-600">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-pink-500" /> for social impact
          </p>
          <p className="text-sm mt-2">© {currentYear} Alejandra Rodriguez. All rights reserved.</p>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer
