'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required'),
  message: z.string().min(10, 'Message too short'),
})

type FormData = z.infer<typeof schema>

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  async function onSubmit(data: FormData) {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="py-12 text-center">
        <p className="font-serif italic text-2xl text-charcoal/60">
          Message sent. I&apos;ll be in touch soon.
        </p>
      </div>
    )
  }

  const inputClass =
    'w-full border border-charcoal/20 bg-transparent px-5 py-4 text-sm text-charcoal placeholder:text-stone focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 outline-none'

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <input {...register('name')} placeholder="Your name" className={inputClass} />
        {errors.name && <p className="mt-1 text-xs text-gold">{errors.name.message}</p>}
      </div>
      <div>
        <input {...register('email')} type="email" placeholder="Your email" className={inputClass} />
        {errors.email && <p className="mt-1 text-xs text-gold">{errors.email.message}</p>}
      </div>
      <div>
        <textarea
          {...register('message')}
          placeholder="Your message"
          rows={6}
          className={inputClass + ' resize-none'}
        />
        {errors.message && <p className="mt-1 text-xs text-gold">{errors.message.message}</p>}
      </div>

      {status === 'error' && (
        <p className="text-sm text-stone">Something went wrong. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-charcoal text-cream label py-4 hover:bg-gold hover:text-charcoal transition-colors duration-300 disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}
