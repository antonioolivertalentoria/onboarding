import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQSection from '../components/FAQSection';
import RelatedLinks from '../components/RelatedLinks';
import ExpertCallout from '../components/ExpertCallout';

export const metadata = {
  title: 'Blog de Onboarding y Recursos Humanos — Biblioteca de Inducción de Personal',
  description: 'Explora nuestra biblioteca especializada en onboarding de personal, retención de talento, marcos regulatorios NOM-035 y tendencias en capital humano en México.',
  alternates: { canonical: 'https://guiaonboarding.com/blog/' },
  openGraph: { url: 'https://guiaonboarding.com/blog/' },
};

export default function BlogHub() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Blog', href: '/blog/' },
  ];

  const relatedLinks = [
    { label: 'Guía Completa de Onboarding', href: '/guia-completa/', icon: '📋' },
    { label: 'Bases Psicológicas de Inducción', href: '/psicologia-organizacional/', icon: '🧠' },
    { label: 'Tendencias Tecnológicas 2026', href: '/tendencias-2026/', icon: '🚀' },
  ];

  const articles = [
    {
      title: 'Diferencia entre Inducción y Onboarding: Guía Comparativa de Metodologías',
      desc: '¿Es lo mismo dar una bienvenida administrativa que estructurar una integración a largo plazo? Desglosamos por qué confundir estos términos eleva la rotación y el costo.',
      href: '/blog/diferencia-induccion-onboarding/',
      date: 'Junio 2026',
      readTime: '10 min',
      icon: '⚖️',
    },
    {
      title: 'Los 10 Errores más Comunes en el Onboarding de Personal y Cómo Evitarlos',
      desc: 'Analizamos las fallas críticas que cometen las empresas en México durante las primeras 72 horas del nuevo talento y cómo diseñar planes de contingencia estratégicos.',
      href: '/blog/errores-comunes-onboarding/',
      date: 'Mayo 2026',
      readTime: '12 min',
      icon: '❌',
    },
    {
      title: 'Cómo Calcular el ROI de tu Programa de Inducción de Personal',
      desc: 'Justifica financieramente la inversión en Recursos Humanos ante la dirección general. Fórmulas matemáticas, KPIs de retención y análisis costo-beneficio.',
      href: '/blog/roi-induccion-personal/',
      date: 'Mayo 2026',
      readTime: '11 min',
      icon: '💸',
    },
    {
      title: 'Onboarding Estratégico para la Generación Z: Claves del Nuevo Talento',
      desc: 'La generación digital más exigente ya está aquí. Aprende cómo estructurar una bienvenida basada en el propósito, la gamificación, la flexibilidad y la salud mental.',
      href: '/blog/onboarding-generacion-z/',
      date: 'Abril 2026',
      readTime: '9 min',
      icon: '🎓',
    },
    {
      title: 'Cómo Automatizar el Onboarding sin Perder la Calidez Humana',
      desc: 'La guía paso a paso para digitalizar pre-onboarding, contratos interactivos, accesos de sistemas y firmas sin deshumanizar el recibimiento del colaborador.',
      href: '/blog/automatizar-onboarding/',
      date: 'Marzo 2026',
      readTime: '11 min',
      icon: '⚙️',
    },
    {
      title: 'Las 6 Mejores Plataformas de Onboarding Digital del Mercado',
      desc: 'Evaluación comparativa y detallada de los mejores softwares (LMS, HRIS y herramientas especializadas) para gestionar la inducción de personal a gran escala.',
      href: '/blog/mejores-plataformas-onboarding/',
      date: 'Febrero 2026',
      readTime: '13 min',
      icon: '💻',
    },
  ];

  const faqs = [
    {
      q: '¿Con qué frecuencia se publica contenido en el Blog de IntegraTalento?',
      a: 'Publicamos investigaciones detalladas, artículos metodológicos e infografías prácticas de forma mensual. Todos nuestros artículos están respaldados por expertos certificados en Recursos Humanos, psicología organizacional y especialistas legales en la normativa STPS en México.',
    },
    {
      q: '¿Cómo puedo aplicar las plantillas gratuitas compartidas en los artículos?',
      a: 'Cada artículo incluye enlaces a herramientas client-side interactivas que puedes personalizar directamente en nuestro portal, tales como generadores de planes de onboarding y calculadoras de ROI. Además, puedes contactar a nuestro equipo aliado de Talentoría para implementaciones de gran escala.',
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <span className="hero-badge">Biblioteca de Recursos Humanos</span>
            <h1 style={{ lineHeight: '1.2', color: '#fff', fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              Blog de Onboarding, Inducción de Personal y Estrategia de RRHH
            </h1>
            <p style={{ margin: '1.5rem auto 0', color: 'rgba(255,255,255,0.9)', fontSize: '1.15rem' }}>
              Artículos de investigación profunda, marcos legales de la STPS, metodologías para combatir la rotación voluntaria temprana y guías tecnológicas para profesionalizar el capital humano en México.
            </p>
          </div>
        </div>
      </section>

      {/* CORE HUB CONTENT */}
      <main className="section bg-white">
        <div className="container">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid-2" style={{ alignItems: 'start', marginBottom: '4.5rem' }}>
            <div>
              <span className="hero-badge" style={{ background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
                Biblioteca Especializada
              </span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', color: 'var(--primary)' }}>
                Estrategias de Retención de Talento Respaldadas por la Ciencia del Trabajo
              </h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                En este hub recopilamos las mejores prácticas y análisis profundos para directores y gerentes de Capital Humano que buscan dejar atrás los formatos obsoletos de bienvenida y asimilar la tecnología e innovación de forma ágil y rentable.
              </p>
              <p>
                Cada uno de nuestros artículos de investigación aborda de manera minuciosa los dolores de cabeza más comunes en la gestión del talento: el diseño de la inducción para la Generación Z, el cálculo exacto del retorno de inversión (ROI) financiero, la selección de herramientas LMS/HRIS idóneas y la prevención sistemática de riesgos psicosociales regulados por la NOM-035.
              </p>
            </div>
            <div>
              <ExpertCallout variant="inline" />
            </div>
          </div>

          <div style={{ margin: '4rem 0 2rem' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Artículos de Investigación Destacados</h2>
            
            <div className="card-grid">
              {articles.map((art, idx) => (
                <Link href={art.href} key={idx} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                    <div>
                      <div className="card-icon">{art.icon}</div>
                      <h3 style={{ fontSize: '1.25rem', marginTop: '0', marginBottom: '0.75rem', lineHeight: '1.3' }}>
                        {art.title}
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                        {art.desc}
                      </p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-light)', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                      <span>🕒 Lectura: {art.readTime}</span>
                      <span>📅 {art.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '5rem' }}>
            <ExpertCallout variant="banner" />
          </div>

          <RelatedLinks title="Nuestras Guías Pilares de Onboarding" links={relatedLinks} />
        </div>
      </main>

      {/* FAQ SECTION */}
      <FAQSection faqs={faqs} schemaId="blog-hub-faq" />
    </>
  );
}
