export default {
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: (R: { required: () => unknown }) => R.required() },
    { name: 'slug', type: 'slug', options: { source: 'title' }, validation: (R: { required: () => unknown }) => R.required() },
    { name: 'category', type: 'string', options: { list: ['habits', 'mindset', 'wellness', 'lifestyle', 'personal'] } },
    { name: 'publishedAt', type: 'datetime', validation: (R: { required: () => unknown }) => R.required() },
    {
      name: 'coverImage',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', validation: (R: { required: () => unknown }) => R.required() }],
    },
    { name: 'excerpt', type: 'text', rows: 3 },
    {
      name: 'body',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }],
    },
  ],
  preview: { select: { title: 'title', media: 'coverImage', subtitle: 'category' } },
}
