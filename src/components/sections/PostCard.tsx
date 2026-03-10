'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { imageReveal, fadeUp } from '@/lib/animations'
import { formatDate } from '@/lib/utils'
import type { Post } from '@/lib/sanity.queries'

const PLACEHOLDER_IMAGES: Record<string, string> = {
  habits: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
  mindset: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80',
  wellness: 'https://images.unsplash.com/photo-1540206395-68808572332f?w=800&q=80',
  lifestyle: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&q=80',
  personal: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=800&q=80',
}

export default function PostCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  const reduce = useReducedMotion()
  const imgSrc = PLACEHOLDER_IMAGES[post.category] || PLACEHOLDER_IMAGES.habits

  return (
    <motion.article
      variants={reduce ? {} : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      <Link href={`/blog/${post.slug.current}`} className="group block">
        <motion.div
          className="overflow-hidden aspect-[3/4] mb-5"
          variants={reduce ? {} : imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <Image
            src={imgSrc}
            alt={post.coverImage?.alt || post.title}
            width={600}
            height={800}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
          />
        </motion.div>
        <p className="label text-gold mb-2">{post.category}</p>
        <h3 className="font-serif text-2xl font-normal mb-2 group-hover:text-gold transition-colors leading-snug">
          {post.title}
        </h3>
        <p className="text-stone text-sm leading-relaxed line-clamp-2 mb-3">{post.excerpt}</p>
        <p className="label text-stone/60">{formatDate(post.publishedAt)}</p>
      </Link>
    </motion.article>
  )
}
