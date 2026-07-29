import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQSection from '../components/FAQSection';
import RelatedLinks from '../components/RelatedLinks';
import ExpertCallout from '../components/ExpertCallout';

export const metadata = {
  title: 'Onboarding Especializado por Sector Industrial | Talentoría',
  description: 'Guía y marcos metodológicos de inducción adaptados a los sectores de tecnología, manufactura, retail, financiero y salud en México. Reduce la rotación con onboarding vertical.',
  alternates: { canonical: 'https://guiaonboarding.com/industrias/' },
  openGraph: { url: 'https://guiaonboarding.com/industrias/' },
};

export default function IndustriasHub() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Industrias' }
  ];

  const industries = [
    {
      title: 'Tecnología y Software',
      slug: 'tecnologia',
      icon: '💻',
      desc: 'Optimiza la integración de desarrolladores, ingenieros de datos y perfiles técnicos con un pre-onboarding digital, setup automatizado de entornos de desarrollo y dinámicas de buddy técnico.',
      keywords: 'Onboarding técnico, metodologías ágiles, reducción de rotación en TI.'
    },
    {
      title: 'Manufactura e Industrial',
      slug: 'manufactura',
      icon: '🏭',
      desc: 'Garantiza la seguridad laboral en planta, el cumplimiento estricto de certificaciones y la capacitación operativa técnica para operarios con programas estructurados de integración presencial.',
      keywords: 'Seguridad industrial, inducción técnica operativa, NOM-035 en planta.'
    },
    {
      title: 'Servicios Financieros',
      slug: 'financiero',
      icon: '🏦',
      desc: 'Alinea al talento comercial y operativo bajo estrictas normativas del sector (CNBV, lavado de dinero), procesos de ciberseguridad, manejo de datos sensibles e inducción ética.',
      keywords: 'Cumplimiento normativo financiero, ciberseguridad corporativa, asimilación de KPIs.'
    },
    {
      title: 'Retail y Consumo Masivo',
      slug: 'retail',
      icon: '🛍️',
      desc: 'Acelera la curva de aprendizaje del personal de primera línea en puntos de venta, optimizando la inducción rápida en servicio al cliente, manejo de inventario y asimilación de cultura de marca.',
      keywords: 'Onboarding masivo, rotación en tiendas, experiencia de cliente de entrada.'
    },
    {
      title: 'Salud y Farmacia',
      slug: 'salud',
      icon: '🏥',
      desc: 'Protege la calidad del servicio clínico mediante un onboarding estructurado en normativas de COFEPRIS, bioseguridad, manejo de expedientes clínicos y empatía en la atención del paciente.',
      keywords: 'Normativas de salud, COFEPRIS, inducción para personal médico y de enfermería.'
    }
  ];

  const faqs = [
    {
      q: '¿Por qué es fundamental tener un onboarding específico por sector industrial?',
      a: 'Un proceso genérico de inducción ignora los retos críticos y operativos de cada industria. Por ejemplo, en manufactura, un onboarding deficiente pone en riesgo la integridad física (seguridad laboral), mientras que en tecnología ralentiza el setup de código y retrasa lanzamientos. Diseñar un onboarding vertical asegura que las competencias de seguridad, cumplimiento, técnica y cultura se asimilen con mayor agilidad.'
    },
    {
      q: '¿Cómo afecta la rotación de personal al no contar con inducción especializada?',
      a: 'Las industrias en México registran tasas de rotación temprana (primeros 90 días) muy dispares. En Retail y Consumo Masivo puede alcanzar el 40%, mientras que en Tecnología impacta el costo operativo por la escasez de talento calificado. Un onboarding especializado ataca las causas raíz de la fuga de talento de cada nicho, amortizando el costo de reclutamiento de manera inmediata.'
    },
    {
      q: '¿Qué normativas mexicanas exigen procesos formalizados de onboarding?',
      a: 'Principalmente la NOM-035-STPS-2018. Esta norma obliga a los patrones a promover un entorno organizacional favorable y prevenir riesgos psicosociales. Un onboarding desorganizado genera incertidumbre y estrés en el colaborador, constituyendo un incumplimiento a la norma. Asimismo, normativas de protección de datos (LFPDPPP) y de seguridad e higiene (NOM-019-STPS) requieren capacitación formal desde el día uno.'
    }
  ];

  const relatedLinks = [
    { label: 'Reducir la Rotación Temprana', href: '/objetivos/reducir-rotacion/', icon: '🎯' },
    { label: 'Acelerar Productividad Inicial', href: '/objetivos/acelerar-productividad/', icon: '⚡' },
    { label: 'Alineación NOM-035 en Inducción', href: '/objetivos/cumplimiento-nom-035/', icon: '⚖️' },
    { label: 'Cultura Organizacional e Integración', href: '/objetivos/cultura-organizacional/', icon: '🤝' }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">📍 Especialización Vertical</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>
            Onboarding de Personal por Sector Industrial
          </h1>
          <p>
            Cada industria posee dinámicas operativas, normativas y culturales únicas. Descubre cómo estructurar un proceso de onboarding a la medida para mitigar la rotación y acelerar la productividad desde el primer día.
          </p>
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </section>

      {/* HUB INTRODUCTION */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ color: 'var(--primary)', textAlign: 'left', marginTop: '0' }}>
              La necesidad de un enfoque sectorial en la inducción de personal
            </h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              En el panorama corporativo moderno de México, los departamentos de Capital Humano cometen a menudo el error de aplicar un <strong>onboarding estandarizado</strong> a toda la plantilla, sin considerar que los requerimientos operativos de un desarrollador de software difieren radicalmente de los de un tornero CNC en una planta automotriz o de un cajero de tienda departamental.
            </p>
            <p>
              El onboarding estratégico y vertical se basa en la segmentación inteligente de los nuevos ingresos. Al estructurar planes de inducción específicos para cada industria, no solo se cumple de mejor forma con las normativas federales vigentes (como la NOM-035 de la STPS), sino que se garantiza una alineación total con la estrategia del negocio. La asimilación de la cultura laboral, la comprensión de los protocolos de ciberseguridad, y el dominio técnico de las herramientas de trabajo aumentan significativamente cuando el proceso de bienvenida habla el lenguaje del sector correspondiente.
            </p>

            <blockquote style={{
              margin: '2rem 0',
              padding: '1.5rem 2rem',
              borderLeft: '4px solid var(--secondary)',
              background: 'var(--bg-soft)',
              fontStyle: 'italic',
              borderRadius: '0 var(--radius-md) var(--radius-md) 0'
            }}>
              "Un onboarding vertical y específico por industria no solo reduce la rotación temprana hasta en un 82%, sino que disminuye el tiempo de adaptabilidad a la mitad, permitiendo que la curva de aprendizaje se traduzca rápidamente en rentabilidad para la organización."
            </blockquote>

            <h3 style={{ marginTop: '2.5rem' }}>Estrategias de inducción adaptadas a la realidad mexicana</h3>
            <p>
              Las grandes corporaciones mexicanas se enfrentan a desafíos complejos que van desde la escasez de talento técnico especializado en el norte del país debido al auge del <em>nearshoring</em>, hasta la rotación masiva de personal en el centro y sur por ofertas competitivas en retail. Un proceso de onboarding de personal robusto debe responder directamente a estas condiciones geoeconómicas. La consultoría especializada en gestión humana nos enseña que un onboarding exitoso requiere tres pilares sectoriales indispensables:
            </p>
            <ul style={{ margin: '1.5rem 0 2rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><strong>Cumplimiento Regulatorio e Higiene:</strong> Auditorías y protocolos exigidos por dependencias oficiales como la Secretaría del Trabajo (STPS), COFEPRIS o la Comisión Nacional Bancaria y de Valores (CNBV), integrados desde el día de la firma del contrato.</li>
              <li><strong>Capacitación Técnica y Operativa Contextualizada:</strong> Lanzar al colaborador al campo de trabajo con un dominio mínimo certificado de los sistemas del sector, evitando cuellos de botella e incidentes de seguridad.</li>
              <li><strong>Buddy Program e Integración Social Focalizada:</strong> Un programa de mentoría entre pares (Buddy Program) que comprenda la cultura de la industria en la que trabaja (ritmos ágiles en desarrollo ágil de software, rigurosos turnos de producción en manufactura, etc.).</li>
            </ul>

            <p style={{ marginBottom: '3rem' }}>
              Para lograr este nivel de sofisticación corporativa, los departamentos de Recursos Humanos de las empresas líderes en el país colaboran con firmas de consultoría como <a href="https://talentoria.com/onboarding/" target="_blank" rel="noopener noreferrer"><strong>Talentoría</strong></a>, expertos en diagnosticar, diseñar e implementar programas de inducción especializados que integran manuales de bienvenida, capacitaciones a directivos y auditorías post-implementación.
            </p>
          </div>

          {/* INDUSTRIES CARD GRID */}
          <div className="card-grid" style={{ marginTop: '2rem' }}>
            {industries.map((ind, i) => (
              <Link href={`/industrias/${ind.slug}/`} key={i} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div className="card-icon">{ind.icon}</div>
                  <h3 style={{ fontSize: '1.3rem', margin: '0.5rem 0 0.8rem 0' }}>{ind.title}</h3>
                  <p style={{ flexGrow: 1, fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>{ind.desc}</p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', borderTop: '1px solid var(--border-light)', paddingTop: '1rem', marginBottom: '1.5rem' }}>
                    <strong>Keywords:</strong> {ind.keywords}
                  </div>
                  <span className="card-link" style={{ fontSize: '0.9rem', color: 'var(--secondary)', fontWeight: '600' }}>
                    Ver estrategia completa →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERT CALLOUT */}
      <section className="section section-alt" style={{ padding: '4rem 0' }}>
        <div className="container">
          <ExpertCallout variant="banner" />
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection faqs={faqs} schemaId="industrias-hub-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white" style={{ padding: '4rem 0', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <RelatedLinks title="Estrategias y Objetivos de Onboarding" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
