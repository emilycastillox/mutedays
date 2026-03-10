import type { Metadata } from 'next'
import { getPosts } from '@/lib/sanity.queries'
import BlogIndex from './BlogIndex'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Wellness, mindset, habits, and lifestyle — from Mute Days.',
}

const CATEGORIES = ['All', 'Habits', 'Mindset', 'Wellness', 'Lifestyle', 'Personal']

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-cream">
      <div className="max-w-screen-xl mx-auto">
        <h1 className="font-serif text-[clamp(40px,6vw,80px)] font-light mb-12">Journal</h1>
        <BlogIndex posts={posts} categories={CATEGORIES} />
      </div>
    </div>
  )
}
