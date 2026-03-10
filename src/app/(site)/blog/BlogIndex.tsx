'use client'

import { useState } from 'react'
import PostCard from '@/components/sections/PostCard'
import type { Post } from '@/lib/sanity.queries'

export default function BlogIndex({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [active, setActive] = useState('All')

  const filtered =
    active === 'All'
      ? posts
      : posts.filter(p => p.category.toLowerCase() === active.toLowerCase())

  return (
    <>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-3 mb-16 border-b border-charcoal/10 pb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`label px-5 py-2 border transition-all ${
              active === cat
                ? 'border-charcoal bg-charcoal text-cream'
                : 'border-charcoal/20 text-stone hover:border-charcoal hover:text-charcoal'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-stone text-lg">No posts in this category yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {filtered.map(post => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </>
  )
}
