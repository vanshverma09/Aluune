import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogType?: string;
  noIndex?: boolean;
}

export function SEOHead({
  title = 'aluune - The Heritage of Beauty',
  description = 'Premium suncare rooted in heritage and science for radiant, protected skin. Discover lightweight, nurturing formulas that protect your skin with care.',
  keywords = 'sunscreen, heritage skincare, SPF, suncare, skin protection, aluune',
  canonicalUrl,
  ogType = 'website',
  noIndex = false,
}: SEOHeadProps) {
  const fullTitle = title.includes('aluune') ? title : `${title} | aluune`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />

      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}