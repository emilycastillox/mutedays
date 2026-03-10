import Link from 'next/link'
import { Instagram } from 'lucide-react'

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-16">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
          <Link href="/" className="font-serif tracking-widest text-sm uppercase text-cream">
            Mute Days
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-6 md:gap-10">
              {[
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Events', href: '/events' },
                { label: 'Connect', href: '/connect' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="label text-cream/60 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com/mutedays"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-cream/60 hover:text-gold transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://tiktok.com/@mutedays"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-cream/60 hover:text-gold transition-colors"
            >
              <TikTokIcon />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 text-center">
          <p className="label text-stone">© {new Date().getFullYear()} Mute Days. By Zar Levaggi.</p>
        </div>
      </div>
    </footer>
  )
}
