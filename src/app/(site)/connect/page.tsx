import type { Metadata } from 'next'
import ContactForm from './ContactForm'
import { Instagram } from 'lucide-react'

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z" />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Connect',
  description: 'Get in touch with Mute Days.',
}

export default function ConnectPage() {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-cream">
      <div className="max-w-xl mx-auto">
        <p className="label text-stone mb-4">Get in touch</p>
        <h1 className="font-serif text-[clamp(40px,6vw,72px)] font-light mb-16">Connect</h1>

        <ContactForm />

        <div className="mt-16 pt-12 border-t border-charcoal/10 flex items-center justify-center gap-6">
          <a
            href="https://instagram.com/mutedays"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-stone hover:text-gold transition-colors"
          >
            <Instagram size={22} />
          </a>
          <a
            href="https://tiktok.com/@mutedays"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="text-stone hover:text-gold transition-colors"
          >
            <TikTokIcon />
          </a>
        </div>
      </div>
    </div>
  )
}
