"use client"

import { motion } from "framer-motion"

const experiences = [
  {
    company: "Intermodal Telematics SL",
    role: "Desarrollador Fullstack",
    period: "2023 - Presente",
    description: [
      "Desarrollo y soporte de sistema de automatización de caché en Java",
      "Integración del sistema de caché con APIs propias",
      "Implementación y mejora de procesos de automatización con pruebas en despliegue",
      "Colaboración en revisiones de código y creación de aplicaciones web en React"
    ]
  },
  {
    company: "EventRift",
    role: "Desarrollador Fullstack",
    period: "2023 - Presente",
    description: [
      "Diseño e implementación de bases de datos (PostgreSQL | Supabase)",
      "Desarrollo de API RESTful con NestJS y TypeScript",
      "Implementación de autenticación JWT",
      "Arquitectura modular con NestJS"
    ]
  }
]

export default function Experience() {
  return (
    <section className="min-h-screen bg-neutral-950 px-8 py-20">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-white mb-16 text-center"
        >
          Experiencia <span className="text-green-400">Laboral</span>
        </motion.h1>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 border-l-2 border-neutral-800"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-400"></div>
              
              <div className="mb-2">
                <span className="text-green-400 text-sm font-mono">{exp.period}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
              <p className="text-neutral-400 text-lg mb-4">{exp.company}</p>
              
              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-neutral-400 flex items-start gap-2">
                    <span className="text-green-400 mt-1">▹</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
