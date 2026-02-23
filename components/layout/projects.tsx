"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const projects = [
  {
    name: "EventRift",
    description: "Plataforma de gestión de eventos con sistema de tickets, registro de asistentes y panel de administración. Desarrollo completo desde cero.",
    tech: ["NestJS", "TypeScript", "PostgreSQL", "Supabase", "React"],
    link: "https://eventrift.es",
    live: true
  },
  {
    name: "Sistema de Caché",
    description: "Sistema de automatización de caché para optimización de rendimiento en aplicaciones empresariales Java. Integración con APIs REST.",
    tech: ["Java", "React", "REST API", "Docker"],
    link: "#",
    live: false
  }
]

export default function Projects() {
  return (
    <section className="min-h-screen bg-neutral-900 px-8 py-20">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-white mb-16 text-center"
        >
          Pro<span className="text-green-400">yectos</span>
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-neutral-800/50 p-6 rounded-xl border border-neutral-700 hover:border-green-400/50 transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors">
                  {project.name}
                </h3>
                {project.live && (
                  <span className="text-xs px-2 py-1 bg-green-400/20 text-green-400 rounded">Live</span>
                )}
              </div>
              
              <p className="text-neutral-400 mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span 
                    key={tech}
                    className="px-2 py-1 bg-neutral-700 text-neutral-300 rounded text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <Link 
                href={project.link}
                target="_blank"
                className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
              >
                Ver proyecto 
                <span>→</span>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <a 
            href="https://github.com/zino243"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            Ver más en GitHub 
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
