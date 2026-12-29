import SiteChrome from '@/components/SiteChrome'
import { profile, SITE_URL, socialList } from '@/data/siteData'

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: profile.fullName,
      url: SITE_URL,
      jobTitle: profile.role,
      description: profile.description,
      sameAs: socialList.map((s) => s.href),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: profile.fullName,
      description: profile.description,
      author: { '@id': `${SITE_URL}/#person` },
    },
  ],
}

// Route group: "(site)" is not part of any URL. Every main site page gets the
// editorial header and footer; /scratee sits outside this group.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />
      {children}
    </SiteChrome>
  )
}
