import { site } from '@/lib/site'

// Structured data (schema.org): tells search engines who this page is about and which profiles and companies are mine.
// Only repeats what visitors can see on the page, as Google requires.
const personId = `${site.url}/#person`

const organization = (name: string, url: string) => ({
  '@type': 'Organization',
  name,
  url,
  founder: { '@id': personId },
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: site.url,
  mainEntity: {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    alternateName: site.handle,
    url: site.url,
    image: `${site.url}${site.avatar.src}`,
    description: site.about.seoDescription,
    knowsAbout: ['Mathematics', 'Physics', 'Quantitative finance'],
    worksFor: [
      organization('QuantFrame', site.quantframe.url),
      organization('FrontierHack', site.frontierhack.url),
    ],
    sameAs: site.socials.map((s) => s.profileUrl),
  },
}

export default function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the text from ever closing the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  )
}
