'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo">
          Integra<em>Talento</em>
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Menú" aria-expanded={open}>
          {open ? '✕' : '☰'}
        </button>
        <nav className={`nav${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          <Link href="/etapas/">Etapas</Link>
          <Link href="/modalidades/">Modalidades</Link>
          <Link href="/herramientas/">Herramientas</Link>
          <Link href="/industrias/">Industrias</Link>
          <Link href="/objetivos/">Objetivos</Link>
          <Link href="/guia-completa/">Guía Completa</Link>
          <Link href="/blog/">Blog</Link>
        </nav>
      </div>
    </header>
  );
}
