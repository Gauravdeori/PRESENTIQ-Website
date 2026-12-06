import { site, siteUrl } from '@/content/site'

/** Organization + SoftwareApplication. No ratings, reviews or prices. */
export function jsonLd() {
  const org = {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: site.name,
    url: siteUrl,
    logo: `${siteUrl}/brand/logo.png`,
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
    ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
  }

  const app = {
    '@type': 'SoftwareApplication',
    '@id': `${siteUrl}/#software`,
    name: site.name,
    description: site.description,
    url: siteUrl,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web, Android, iOS',
    publisher: { '@id': `${siteUrl}/#organization` },
  }

  return { '@context': 'https://schema.org', '@graph': [org, app] }
}
