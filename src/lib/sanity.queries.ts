import { client } from './sanity.client'

export type Post = {
  _id: string
  title: string
  slug: { current: string }
  category: string
  publishedAt: string
  coverImage: { asset: { _ref: string }; alt: string }
  excerpt: string
  body?: unknown[]
}

export type Event = {
  _id: string
  title: string
  slug: { current: string }
  date: string
  location: string
  description: string
  ticketUrl?: string
  coverImage?: { asset: { _ref: string } }
  isFeatured: boolean
  isPast: boolean
}

export type SiteSettings = {
  tagline?: string
  heroImage?: { asset: { _ref: string } }
  newsletterCTA?: string
  founderBio?: unknown[]
  founderPortrait?: { asset: { _ref: string }; alt: string }
  mission?: string
}

const hasSanityConfig = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)

export async function getPosts(): Promise<Post[]> {
  if (!hasSanityConfig) return MOCK_POSTS
  return client.fetch(`*[_type == "post"] | order(publishedAt desc) {
    _id, title, slug, category, publishedAt, coverImage, excerpt
  }`)
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!hasSanityConfig) return MOCK_POSTS.find(p => p.slug.current === slug) || null
  return client.fetch(`*[_type == "post" && slug.current == $slug][0] {
    _id, title, slug, category, publishedAt, coverImage, excerpt, body
  }`, { slug })
}

export async function getRelatedPosts(category: string, excludeId: string): Promise<Post[]> {
  if (!hasSanityConfig) return MOCK_POSTS.filter(p => p.category === category && p._id !== excludeId).slice(0, 2)
  return client.fetch(`*[_type == "post" && category == $category && _id != $excludeId] | order(publishedAt desc)[0...2] {
    _id, title, slug, category, publishedAt, coverImage, excerpt
  }`, { category, excludeId })
}

export async function getEvents(): Promise<{ upcoming: Event[]; past: Event[] }> {
  if (!hasSanityConfig) return {
    upcoming: MOCK_EVENTS.filter(e => !e.isPast),
    past: MOCK_EVENTS.filter(e => e.isPast),
  }
  return client.fetch(`{
    "upcoming": *[_type == "event" && isPast == false] | order(date asc),
    "past": *[_type == "event" && isPast == true] | order(date desc)[0...6]
  }`)
}

export async function getUpcomingEvents(limit = 2): Promise<Event[]> {
  if (!hasSanityConfig) return MOCK_EVENTS.filter(e => !e.isPast).slice(0, limit)
  return client.fetch(`*[_type == "event" && isPast == false] | order(date asc)[0...$limit]`, { limit })
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!hasSanityConfig) return {}
  return client.fetch(`*[_type == "siteSettings"][0]`)
}

export async function getLatestPost(): Promise<Post | null> {
  if (!hasSanityConfig) return MOCK_POSTS[0] || null
  return client.fetch(`*[_type == "post"] | order(publishedAt desc)[0] { _id, title, slug }`)
}

export async function getNextEvent(): Promise<Event | null> {
  if (!hasSanityConfig) return MOCK_EVENTS.find(e => !e.isPast) || null
  return client.fetch(`*[_type == "event" && isPast == false] | order(date asc)[0]`)
}

// Mock data for development / when Sanity is not configured
const MOCK_POSTS: Post[] = [
  {
    _id: '1',
    title: 'How I Built a Morning Routine That Actually Sticks',
    slug: { current: 'morning-routine-that-sticks' },
    category: 'habits',
    publishedAt: '2025-03-01T10:00:00Z',
    coverImage: { asset: { _ref: '' }, alt: 'Morning light through curtains' },
    excerpt: 'Most routines fail because we try to change everything at once. Here is the framework I use to build habits that last.',
  },
  {
    _id: '2',
    title: 'The Power of Doing Nothing: A Case for Rest',
    slug: { current: 'power-of-doing-nothing' },
    category: 'mindset',
    publishedAt: '2025-02-15T10:00:00Z',
    coverImage: { asset: { _ref: '' }, alt: 'Serene landscape' },
    excerpt: 'Rest is not the absence of productivity — it is the foundation of it. Here is why scheduling silence changed everything.',
  },
  {
    _id: '3',
    title: 'Energize Without Caffeine: 5 Practices That Work',
    slug: { current: 'energize-without-caffeine' },
    category: 'wellness',
    publishedAt: '2025-02-01T10:00:00Z',
    coverImage: { asset: { _ref: '' }, alt: 'Woman stretching in sunlight' },
    excerpt: 'What if you could have sustained energy all day without a single cup of coffee? These five practices made that possible for me.',
  },
]

const MOCK_EVENTS: Event[] = [
  {
    _id: 'e1',
    title: 'Mute Day Retreat: Spring Edition',
    slug: { current: 'mute-day-retreat-spring' },
    date: '2026-04-20T09:00:00Z',
    location: 'Los Angeles, CA',
    description: 'A full day of intentional silence, guided movement, and community gathering. Limited spots available.',
    ticketUrl: 'https://instagram.com/mutedays',
    isFeatured: true,
    isPast: false,
  },
  {
    _id: 'e2',
    title: 'Wellness Workshop: Reset & Renew',
    slug: { current: 'wellness-workshop-reset' },
    date: '2025-12-15T14:00:00Z',
    location: 'Virtual',
    description: 'A 2-hour virtual workshop covering the fundamentals of creating your own Mute Day practice.',
    isPast: true,
    isFeatured: false,
  },
]
