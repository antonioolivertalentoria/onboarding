import Link from 'next/link';

export default function RelatedLinks({ title, links }) {
  return (
    <div className="related">
      <h3>{title || 'Contenido Relacionado'}</h3>
      <div className="related-grid">
        {links.map((link, i) => (
          <Link key={i} href={link.href} className="related-item">
            <span style={{fontSize:'1.2rem'}}>{link.icon || '→'}</span>
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
