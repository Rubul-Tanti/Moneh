export type BlogPost = {
  slug: string
  category: string
  date: string
  title: string
  excerpt: string
  content: string
}

const markdownFiles = import.meta.glob('./*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

const categories: Record<string, string> = {
  '01-seo-guide-2027': 'SEO',
  '02-website-design-2027': 'Web Design',
  '03-mobile-app-development-2027': 'Mobile Apps',
  '04-digital-marketing-2027': 'Digital Marketing',
  '05-brand-logo-design-2027': 'Branding',
  '06-branding-guide-2027': 'Branding',
  '07-ads-creation-2027': 'Advertising',
  '08-meta-ads-2027': 'Paid Social',
  '09-google-ads-2027': 'Google Ads',
}

function metadataValue(markdown: string, label: string): string | undefined {
  const match = markdown.match(
    new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`, 'i'),
  )
  return match?.[1]?.trim()
}

function slugFromFile(path: string, markdown: string): string {
  const fileName = path.split('/').pop()?.replace(/\.md$/, '') ?? ''
  const numberedFile = fileName.replace(/^\d+-/, '')
  const urlSlug = metadataValue(markdown, 'URL Slug')?.replace(/^\/+/, '')
  return urlSlug || numberedFile
}

function bodyWithoutMetadata(markdown: string): string {
  const headingIndex = markdown.indexOf('\n# ')
  if (headingIndex === -1) return markdown

  return markdown
    .slice(headingIndex + 1)
    .trim()
    .replace(/^#\s+.+\n+/, '')
    .split(/\n## FAQPage JSON-LD\s*\n/i)[0]
    .trim()
}

export const posts: BlogPost[] = Object.entries(markdownFiles)
  .map(([path, markdown]) => {
    const fileName = path.split('/').pop()?.replace(/\.md$/, '') ?? ''
    const title =
      metadataValue(markdown, 'Title \\(H1\\)') ||
      metadataValue(markdown, 'Title') ||
      'Moneh Journal'
    const excerpt =
      metadataValue(markdown, 'Meta Description') ||
      'Practical ideas and guidance from the Moneh studio.'

    return {
      slug: slugFromFile(path, markdown),
      category: categories[fileName] || 'Digital Product',
      date: '2027',
      title,
      excerpt,
      content: bodyWithoutMetadata(markdown),
    }
  })
  .sort((a, b) => a.title.localeCompare(b.title))
