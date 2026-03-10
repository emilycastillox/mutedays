export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    { name: 'tagline', type: 'string' },
    { name: 'heroMedia', type: 'file', options: { accept: 'video/*,image/*' } },
    { name: 'heroImage', type: 'image', options: { hotspot: true } },
    { name: 'newsletterCTA', type: 'string' },
    { name: 'announcementBanner', type: 'string' },
    { name: 'founderBio', type: 'array', of: [{ type: 'block' }] },
    {
      name: 'founderPortrait',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string' }],
    },
    { name: 'mission', type: 'text' },
  ],
}
