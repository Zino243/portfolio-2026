"use client"

import { motion } from "framer-motion"

export default function AboutMe() {
  return (
    <section className="min-h-screen bg-neutral-950 px-8 pb-20">
      <div className="max-w-4xl mx-auto pt-32">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-white mb-4"
        >
          About <span className="text-green-400">Me</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-neutral-400 text-lg leading-relaxed space-y-6"
        >
          <p>
            Desarrollador de software con experiencia en la optimización de sistemas de telemetría y desarrollo de aplicaciones multiplataforma. He implementado soluciones eficientes que mejoran el procesamiento de datos y la gestión segura de información corporativa.
          </p>
          <p>
            Mi formación técnica y mi pasión por la innovación me permiten aportar valor en proyectos orientados a crear soluciones modernas y escalables. Siempre estoy aprendiendo nuevas tecnologías y mejorando mis habilidades.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Formación Académica</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2"></div>
              <div>
                <p className="text-white font-medium">Grado Superior - Desarrollo de Aplicaciones Multiplataforma</p>
                <p className="text-neutral-500">IES San Juan de la Rambla · 2025</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-2"></div>
              <div>
                <p className="text-white font-medium">Grado Medio - Microsistemas Informáticos y Redes</p>
                <p className="text-neutral-500">IES San Juan de la Rambla · 2023</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Soft Skills</h2>
          <div className="flex flex-wrap gap-3">
            {["Autogestión", "Autoaprendizaje", "Trabajo en equipo", "Comunicación", "Proactivo", "Adaptabilidad", "Compromiso", "Mentalidad clara"].map((skill, i) => (
              <span 
                key={skill}
                className="px-4 py-2 bg-neutral-900 text-neutral-300 rounded-lg text-sm border border-neutral-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
