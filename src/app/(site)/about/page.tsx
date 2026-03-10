import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet Zar Levaggi, the founder of Mute Days — reshaping wellness, one Mute Day at a time.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=2000&q=80"
          alt="Zar Levaggi"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/30 to-transparent" />
        <div className="relative z-10 px-6 md:px-10 pb-16 max-w-screen-xl mx-auto w-full">
          <p className="label text-gold mb-3">Founder</p>
          <h1 className="font-serif text-[clamp(48px,6vw,80px)] font-light text-cream leading-none">
            Zar Levaggi
          </h1>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="hidden md:block">
              <Image
                src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=900&q=80"
                alt="Zar in a serene setting"
                width={700}
                height={900}
                className="w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="pt-4">
              <p className="label text-stone mb-8">Origin</p>
              <div className="space-y-6 text-[17px] leading-relaxed text-charcoal/80">
                <p>
                  Mute Days began with a simple, radical act: turning everything off. No phone,
                  no emails, no noise. Just one day of intentional silence — and it changed everything.
                </p>
                <p>
                  I&apos;m Zar Levaggi, and I created Mute Days because I was tired of performing
                  wellness while feeling depleted. I wanted something real. Something that worked
                  with the life I actually have, not the one I imagined.
                </p>
                <p>
                  What started as a personal experiment became a practice, and a practice became
                  a community. Today, Mute Days is a framework for anyone who wants to build a life
                  that feels as good as it looks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-charcoal py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-serif italic text-cream text-[clamp(28px,3.5vw,48px)] leading-snug">
            We believe wellness isn&apos;t a destination. It&apos;s a daily decision to prioritize
            the life you actually want — one intentional moment at a time.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {[
              { word: 'Energize.', desc: 'Build momentum through consistent, intentional action.' },
              { word: 'Renew.', desc: 'Rest is not optional. It is the foundation of everything.' },
              { word: 'Repeat.', desc: 'Wellness is not an event. It is a practice, endlessly refined.' },
            ].map(({ word, desc }) => (
              <div key={word} className="border-t border-charcoal/10 pt-10 pb-12 pr-8">
                <h2 className="font-serif text-[clamp(40px,5vw,64px)] font-light text-gold leading-none mb-6">
                  {word}
                </h2>
                <p className="text-stone text-base leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-24 px-6 bg-cream border-t border-charcoal/5">
        <div className="max-w-screen-xl mx-auto text-center">
          <p className="font-serif italic text-[clamp(28px,4vw,48px)] font-light text-charcoal leading-snug">
            &ldquo;Reshaping wellness, one Mute Day at a time.&rdquo;
          </p>
        </div>
      </section>

      {/* Social CTA */}
      <section className="py-20 px-6 bg-cream border-t border-charcoal/5">
        <div className="max-w-screen-xl mx-auto text-center">
          <p className="label text-stone mb-8">Follow along</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://instagram.com/mutedays"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-charcoal label px-10 py-4 hover:bg-charcoal hover:text-cream transition-all duration-300"
            >
              Follow @mutedays on Instagram
            </a>
            <a
              href="https://tiktok.com/@mutedays"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-charcoal label px-10 py-4 hover:bg-charcoal hover:text-cream transition-all duration-300"
            >
              Follow @mutedays on TikTok
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
