"use client"

import { motion } from "framer-motion"

const skills = {
  frontend: {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "TailwindCSS", "JavaScript"]
  },
  backend: {
    title: "Backend",
    items: ["Node.js", "Python", "FastAPI", "Flask", "NestJS"]
  },
  databases: {
    title: "Bases de Datos",
    items: ["PostgreSQL", "Supabase", "MongoDB"]
  },
  tools: {
    title: "Herramientas",
    items: ["Docker", "Git", "JWT", "REST APIs", "Linux"]
  }
}

export default function Skills() {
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
          Tech <span className="text-green-400">Stack</span>
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([key, category], categoryIndex) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-neutral-800/50 p-6 rounded-xl border border-neutral-700"
            >
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                {category.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + i * 0.05 }}
                    className="px-3 py-1.5 bg-neutral-700 text-neutral-300 rounded-md text-sm font-mono"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
