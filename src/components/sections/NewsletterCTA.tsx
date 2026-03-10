'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

export default function NewsletterCTA() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const reduce = useReducedMotion()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="bg-cream py-40 px-6">
      <motion.div
        className="max-w-xl mx-auto text-center"
        variants={reduce ? {} : staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.h2
          className="font-serif text-[clamp(40px,5vw,64px)] font-light text-charcoal leading-none mb-3"
          variants={reduce ? {} : fadeUp}
        >
          Take a Mute Day.
        </motion.h2>
        <motion.p
          className="font-serif text-[clamp(32px,4vw,48px)] font-light text-gold leading-none mb-12"
          variants={reduce ? {} : fadeUp}
        >
          Start here.
        </motion.p>

        {status === 'success' ? (
          <motion.p
            className="font-serif italic text-2xl text-charcoal/60"
            variants={reduce ? {} : fadeUp}
          >
            You&apos;re in. Check your inbox.
          </motion.p>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
            variants={reduce ? {} : fadeUp}
          >
            <input
              type="email"
              required
              placeholder="Your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="flex-1 border border-charcoal/20 bg-transparent px-5 py-4 text-sm text-charcoal placeholder:text-stone focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 outline-none"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-charcoal text-cream label px-8 py-4 hover:bg-gold hover:text-charcoal transition-colors duration-300 disabled:opacity-50"
            >
              {status === 'loading' ? '...' : 'Subscribe'}
            </button>
          </motion.form>
        )}

        {status === 'error' && (
          <p className="mt-3 text-sm text-stone">Something went wrong. Please try again.</p>
        )}
      </motion.div>
    </section>
  )
}
