import Hero from '@/components/sections/Hero'
import Manifesto from '@/components/sections/Manifesto'
import PostCard from '@/components/sections/PostCard'
import NewsletterCTA from '@/components/sections/NewsletterCTA'
import { getPosts, getUpcomingEvents } from '@/lib/sanity.queries'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'

export default async function HomePage() {
  const [posts, events] = await Promise.all([
    getPosts(),
    getUpcomingEvents(2),
  ])
  const featured = posts.slice(0, 3)

  return (
    <>
      <Hero />
      <Manifesto />

      {/* Featured Posts */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-screen-xl mx-auto">
          <p className="label text-stone mb-12">Latest</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {featured.map((post, i) => (
              <PostCard key={post._id} post={post} priority={i === 0} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link href="/blog" className="label text-charcoal hover:text-gold transition-colors">
              View All Posts →
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram Preview */}
      <section className="py-20 px-6 bg-cream border-t border-charcoal/5">
        <div className="max-w-screen-xl mx-auto">
          <p className="label text-stone mb-8 text-center">@mutedays</p>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <a
                key={i}
                href="https://instagram.com/mutedays"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square overflow-hidden bg-stone/10 hover:opacity-80 transition-opacity"
                aria-label="View on Instagram"
              >
                {/* Placeholder — replace with Elfsight embed or Sanity images */}
                <div className="w-full h-full bg-gradient-to-br from-cream to-sage/20" />
              </a>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href="https://instagram.com/mutedays"
              target="_blank"
              rel="noopener noreferrer"
              className="label text-charcoal hover:text-gold transition-colors"
            >
              Follow on Instagram →
            </a>
          </div>
        </div>
      </section>

      {/* Upcoming Events Teaser */}
      {events.length > 0 && (
        <section className="py-20 px-6 bg-charcoal">
          <div className="max-w-screen-xl mx-auto">
            <p className="label text-stone mb-12">Upcoming</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {events.map(event => (
                <div key={event._id} className="border-t border-cream/10 pt-8">
                  <p className="label text-gold mb-3">{formatDate(event.date)}</p>
                  <h3 className="font-serif text-3xl text-cream font-light mb-2">{event.title}</h3>
                  <p className="text-stone text-sm mb-6">{event.location}</p>
                  {event.ticketUrl ? (
                    <a
                      href={event.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label text-gold hover:text-cream transition-colors"
                    >
                      RSVP →
                    </a>
                  ) : (
                    <Link href="/connect" className="label text-gold hover:text-cream transition-colors">
                      RSVP →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterCTA />
    </>
  )
}
