"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const codeObj = {
  developer: {
    name: "Aitor Sanchez",
    role: "Full Stack Developer",
    location: "Tenerife, España",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Python", "NestJS"],
    status: "open_to_work",
    contact: {
      email: "zino243.dev@gmail.com",
      phone: "+34 661 02 69 85",
      github: "github.com/zino243",
      linkedin: "linkedin.com/in/aitordev"
    }
  }
};

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <motion.div 
      ref={ref}
      style={{ y, opacity }}
      className="min-h-screen flex items-center justify-center bg-neutral-950"
    >
      <div className="max-w-2xl w-full p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-4"
        >
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-neutral-500 text-sm ml-2 font-mono">hero.ts</span>
        </motion.div>
        <TerminalCode code={codeObj} />
      </div>
    </motion.div>
  )
}

function TerminalCode({ code }: { code: object }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <pre className="bg-neutral-900 p-6 rounded-lg border border-neutral-800 overflow-x-auto shadow-2xl shadow-black/50">
        <code className="text-sm font-mono">
          <Typewriter code={code} />
        </code>
      </pre>
    </motion.div>
  )
}

function Typewriter({ code }: { code: object }) {
  const lines = JSON.stringify(code, null, 2).split("\n")
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {lines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.4 + i * 0.03 }}
        >
          <span dangerouslySetInnerHTML={{ __html: highlightSyntax(line) }} />
        </motion.div>
      ))}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className="text-green-400"
      >
        ▋
      </motion.span>
    </motion.div>
  )
}

function highlightSyntax(line: string): string {
  return line
    .replace(/"([^"]+)":/g, '<span class="text-blue-300">"$1"</span>:')
    .replace(/: "([^"]+)"/g, ': <span class="text-green-300">"$1"</span>')
    .replace(/: \[([^\]]+)\]/g, (match) => {
      const content = match.replace(/: \[|\]/g, '')
      return ': [<span class="text-orange-300">' + content + '</span>]'
    })
    .replace(/: (true|false)/g, ': <span class="text-purple-300">$1</span>');
}
