'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

export default function Hero() {
  const reduce = useReducedMotion()

  const variants = reduce
    ? { hidden: {}, visible: {} }
    : staggerContainer

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image placeholder — swap for video or Sanity image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000&q=80)',
        }}
        role="img"
        aria-label="Serene mountain landscape"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/30 to-night/20" />

      <motion.div
        className="relative z-10 text-center text-white px-6"
        variants={variants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="font-serif text-[clamp(60px,10vw,96px)] font-light tracking-widest uppercase leading-none mb-6"
          variants={reduce ? {} : fadeUp}
        >
          Mute Days
        </motion.h1>
        <motion.p
          className="label text-white/70 mb-12 tracking-[0.3em]"
          variants={reduce ? {} : fadeUp}
        >
          Reshaping wellness, one Mute Day at a time.
        </motion.p>
        <motion.a
          href="#manifesto"
          className="inline-block border border-white/60 text-white label px-8 py-4 hover:bg-white hover:text-charcoal transition-all duration-300"
          variants={reduce ? {} : fadeUp}
          whileHover={reduce ? {} : { scale: 1.02 }}
        >
          Begin ↓
        </motion.a>
      </motion.div>
    </section>
  )
}
