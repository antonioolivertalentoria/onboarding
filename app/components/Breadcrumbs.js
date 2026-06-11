import Link from 'next/link';

export default function Breadcrumbs({ items }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: item.href ? `https://integratalento.com${item.href}` : undefined,
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {items.map((item, i) => (
          <span key={i}>
            {i > 0 && <span>/</span>}
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span style={{color:'var(--primary)',fontWeight:500}}>{item.label}</span>}
          </span>
        ))}
      </nav>
    </>
  );
}
