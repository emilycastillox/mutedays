'use client'

import { motion, useReducedMotion } from 'framer-motion'

const words = "It's time to get more aggressive about the life you want.".split(' ')

export default function Manifesto() {
  const reduce = useReducedMotion()

  return (
    <section id="manifesto" className="bg-charcoal py-32 px-6">
      <div className="max-w-screen-xl mx-auto text-center">
        <motion.p
          className="font-serif italic text-cream text-[clamp(28px,4vw,56px)] leading-tight"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={reduce ? {} : { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-[0.25em]"
              variants={reduce ? {} : {
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </section>
  )
}
