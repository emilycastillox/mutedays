import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { getPost, getPosts, getRelatedPosts } from '@/lib/sanity.queries'
import { formatDate, calcReadTime } from '@/lib/utils'
import PostCard from '@/components/sections/PostCard'

const PLACEHOLDER_IMAGES: Record<string, string> = {
  habits: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000&q=80',
  mindset: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=2000&q=80',
  wellness: 'https://images.unsplash.com/photo-1540206395-68808572332f?w=2000&q=80',
  lifestyle: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=2000&q=80',
  personal: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=2000&q=80',
}

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map(p => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article' },
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  const related = await getRelatedPosts(post.category, post._id)
  const readTime = post.body ? calcReadTime(post.body as unknown[]) : 3
  const imgSrc = PLACEHOLDER_IMAGES[post.category] || PLACEHOLDER_IMAGES.habits

  return (
    <article className="bg-cream min-h-screen">
      {/* Cover */}
      <div className="relative aspect-video w-full">
        <Image
          src={imgSrc}
          alt={post.coverImage?.alt || post.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Content */}
      <div className="max-w-[720px] mx-auto px-6 py-16">
        <div className="flex items-center gap-4 mb-8">
          <span className="label text-gold">{post.category}</span>
          <span className="label text-stone/50">·</span>
          <span className="label text-stone">{formatDate(post.publishedAt)}</span>
          <span className="label text-stone/50">·</span>
          <span className="label text-stone">{readTime} min read</span>
        </div>

        <h1 className="font-serif text-[clamp(40px,5vw,60px)] font-light leading-tight mb-10">
          {post.title}
        </h1>

        {post.body ? (
          <div className="prose-mute">
            <PortableText value={post.body as Parameters<typeof PortableText>[0]['value']} />
          </div>
        ) : (
          <p className="text-charcoal/70 text-lg leading-relaxed">{post.excerpt}</p>
        )}

        {/* Author */}
        <div className="mt-20 pt-10 border-t border-charcoal/10 flex items-start gap-5">
          <Image
            src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=200&q=80"
            alt="Zar Levaggi"
            width={60}
            height={60}
            className="rounded-full object-cover flex-shrink-0"
            loading="lazy"
          />
          <div>
            <p className="label text-charcoal mb-1">Zar Levaggi</p>
            <p className="text-stone text-sm leading-relaxed">
              Founder of Mute Days. Reshaping wellness, one intentional day at a time.
            </p>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="py-20 px-6 border-t border-charcoal/10">
          <div className="max-w-screen-xl mx-auto">
            <p className="label text-stone mb-12">More from {post.category}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {related.map(p => <PostCard key={p._id} post={p} />)}
            </div>
          </div>
        </section>
      )}

      <div className="py-10 px-6 text-center border-t border-charcoal/5">
        <Link href="/blog" className="label text-stone hover:text-gold transition-colors">
          ← Back to Journal
        </Link>
      </div>
    </article>
  )
}
