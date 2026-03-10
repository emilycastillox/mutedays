import type { Metadata } from 'next'
import Link from 'next/link'
import { getEvents } from '@/lib/sanity.queries'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Upcoming Mute Days events, retreats, and workshops.',
}

export default async function EventsPage() {
  const { upcoming, past } = await getEvents()

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-cream">
      <div className="max-w-screen-xl mx-auto">
        <h1 className="font-serif text-[clamp(40px,6vw,80px)] font-light mb-20">Events</h1>

        {/* Upcoming */}
        <section className="mb-24">
          <p className="label text-stone mb-12">Upcoming</p>
          {upcoming.length === 0 ? (
            <div className="py-16 border-t border-charcoal/10">
              <p className="font-serif italic text-2xl text-charcoal/50">
                No upcoming events.{' '}
                <a
                  href="https://instagram.com/mutedays"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:underline"
                >
                  Follow @mutedays
                </a>{' '}
                for announcements.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcoming.map(event => (
                <article key={event._id} className="border border-charcoal/10 p-8 hover:border-gold transition-colors">
                  <div className="inline-block bg-gold text-charcoal label px-4 py-2 mb-6">
                    {formatDate(event.date)}
                  </div>
                  <h2 className="font-serif text-3xl font-light mb-2">{event.title}</h2>
                  <p className="label text-stone mb-4">{event.location}</p>
                  {event.description && (
                    <p className="text-charcoal/70 text-sm leading-relaxed mb-6">{event.description}</p>
                  )}
                  {event.ticketUrl ? (
                    <a
                      href={event.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label border border-charcoal px-8 py-3 hover:bg-charcoal hover:text-cream transition-all inline-block"
                    >
                      RSVP →
                    </a>
                  ) : (
                    <Link
                      href="/connect"
                      className="label border border-charcoal px-8 py-3 hover:bg-charcoal hover:text-cream transition-all inline-block"
                    >
                      RSVP →
                    </Link>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Past */}
        {past.length > 0 && (
          <section>
            <p className="label text-stone mb-8">Past Events</p>
            <div className="space-y-0">
              {past.map(event => (
                <div key={event._id} className="border-t border-charcoal/10 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2 opacity-60">
                  <div>
                    <span className="label text-stone mr-6">{formatDate(event.date)}</span>
                    <span className="font-serif text-xl text-charcoal/80">{event.title}</span>
                  </div>
                  <span className="label text-stone">{event.location}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
