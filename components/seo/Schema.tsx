import Script from 'next/script';

// 1. Local Business & Organization Schema
export function LocalBusinessSchema() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Organization'],
    '@id': 'https://peekaboothuk.com/#organization',
    name: 'Peek-A-Booth UK',
    description: 'Premium photo booth rental services in the UK, specializing in Vogue Magazine Booths, 360 Video Booths, and Open Air setups for weddings and corporate events.',
    url: 'https://peekaboothuk.com',
    telephone: '+44 20 7946 0192',
    email: 'info@peekaboothuk.com',
    logo: 'https://peekaboothuk.com/icon.png',
    image: 'https://peekaboothuk.com/premium-photobooth.png',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'GB',
      addressLocality: 'London', // Primary Hub
      addressRegion: 'Greater London'
    },
    areaServed: [
      { '@type': 'City', name: 'London' },
      { '@type': 'City', name: 'Birmingham' },
      { '@type': 'City', name: 'Manchester' },
      { '@type': 'City', name: 'Leeds' }
    ],
    priceRange: '££',
    sameAs: [
      'https://www.instagram.com/peekaboothuk/',
      'https://www.facebook.com/peekaboothuk/'
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Vogue Magazine Photo Booth Rental',
          url: 'https://peekaboothuk.com/vogue-magazine-photo-booth-rental'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: '360 Video Booth Rental',
          url: 'https://peekaboothuk.com/360-photo-booth-rental'
        }
      }
    ]
  };

  return (
    <Script
      id="local-business-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 2. FAQ Schema
export function FAQSchema({ faqs }: { faqs: { q: string; a: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <Script
      id={`faq-schema-${Math.random().toString(36).substr(2, 9)}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 3. Breadcrumb Schema
export function BreadcrumbSchema({ items }: { items: { name: string; item: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((breadcrumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: breadcrumb.name,
      item: breadcrumb.item,
    })),
  };

  return (
    <Script
      id="breadcrumb-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
