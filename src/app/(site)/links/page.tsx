import type { Metadata } from 'next'
import Link from 'next/link'
import { getLatestPost, getNextEvent } from '@/lib/sanity.queries'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Links',
  description: 'Everything Mute Days in one place.',
}

export default async function LinksPage() {
  const [latestPost, nextEvent] = await Promise.all([getLatestPost(), getNextEvent()])

  const links = [
    { label: 'Instagram @mutedays', href: 'https://instagram.com/mutedays', external: true },
    { label: 'TikTok @mutedays', href: 'https://tiktok.com/@mutedays', external: true },
    ...(latestPost
      ? [{ label: `Latest Post: ${latestPost.title}`, href: `/blog/${latestPost.slug.current}`, external: false }]
      : []),
    ...(nextEvent
      ? [{ label: `Upcoming: ${nextEvent.title} — ${formatDate(nextEvent.date)}`, href: nextEvent.ticketUrl || '/events', external: Boolean(nextEvent.ticketUrl) }]
      : []),
    { label: 'Subscribe to Newsletter', href: '/#newsletter', external: false },
  ]

  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 py-20">
      <Link href="/" className="font-serif tracking-widest text-xl uppercase mb-16 text-charcoal hover:text-gold transition-colors">
        Mute Days
      </Link>

      <nav className="w-full max-w-sm space-y-3">
        {links.map(link => (
          link.external ? (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full border border-charcoal/20 text-center label px-6 py-5 text-charcoal hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300"
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.label}
              href={link.href}
              className="block w-full border border-charcoal/20 text-center label px-6 py-5 text-charcoal hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300"
            >
              {link.label}
            </Link>
          )
        ))}
      </nav>

      <p className="label text-stone mt-16">
        Reshaping wellness, one Mute Day at a time.
      </p>
    </div>
  )
}
