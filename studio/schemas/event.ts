export default {
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: (R: { required: () => unknown }) => R.required() },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'date', type: 'datetime', validation: (R: { required: () => unknown }) => R.required() },
    { name: 'location', type: 'string' },
    { name: 'description', type: 'text' },
    { name: 'ticketUrl', type: 'url' },
    { name: 'coverImage', type: 'image', options: { hotspot: true } },
    { name: 'isFeatured', type: 'boolean', initialValue: false },
    { name: 'isPast', type: 'boolean', initialValue: false },
  ],
  orderings: [
    { title: 'Date, Newest', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
}
