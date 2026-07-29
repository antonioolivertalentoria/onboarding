import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQSection from '../components/FAQSection';
import RelatedLinks from '../components/RelatedLinks';
import ExpertCallout from '../components/ExpertCallout';

export const metadata = {
  title: 'Alineación de Objetivos Estratégicos del Onboarding | Talentoría',
  description: 'Conoce cómo estructurar el onboarding de personal para alcanzar objetivos de negocio clave: reducir la rotación temprana, elevar la productividad, cumplir la NOM-035 y fidelizar talento.',
  alternates: { canonical: 'https://guiaonboarding.com/objetivos/' },
  openGraph: { url: 'https://guiaonboarding.com/objetivos/' },
};

export default function ObjetivosHub() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Objetivos' }
  ];

  const businessGoals = [
    {
      title: 'Reducir la Rotación Temprana',
      slug: 'reducir-rotacion',
      icon: '📉',
      desc: 'Disminuye la deserción voluntaria durante los primeros 90 días de contratación (periodo de prueba). Genera lealtad desde el primer día y ahorra millones en costos recurrentes de reclutamiento.',
      keywords: 'Retención de talento, costos de rotación de personal, fidelización temprana.'
    },
    {
      title: 'Aceleración de la Productividad',
      slug: 'acelerar-productividad',
      icon: '⚡',
      desc: 'Optimiza la curva de aprendizaje del nuevo ingreso para acortar el tiempo en el que comienza a generar valor real para la organización. Reduce cuellos de botella mediante adiestramiento guiado.',
      keywords: 'Curva de aprendizaje, KPIs de nuevo ingreso, eficiencia operativa rápida.'
    },
    {
      title: 'Cultura Organizacional e Integración',
      slug: 'cultura-organizacional',
      icon: '🤝',
      desc: 'Inmerge al nuevo personal en los valores rectores, la visión a largo plazo y la filosofía ética de la organización. Fomenta un clima laboral sano e integrador desde el primer momento.',
      keywords: 'Valores corporativos, inmersión cultural, socialización y buddy program.'
    },
    {
      title: 'Cumplimiento Normativo NOM-035',
      slug: 'cumplimiento-nom-035',
      icon: '⚖️',
      desc: 'Previene factores de riesgo psicosocial y promueve un entorno organizacional favorable. Blindaje legal ante inspecciones de la STPS y fomento activo de la salud mental.',
      keywords: 'Riesgos psicosociales STPS, entorno favorable, salud ocupacional en México.'
    },
    {
      title: 'Fortalecimiento de Employer Branding',
      slug: 'employer-branding',
      icon: '🌟',
      desc: 'Convierte el proceso de inducción en una poderosa herramienta de marca empleadora. Diseña bienvenidas memorables que el colaborador comparta orgullosamente en redes como LinkedIn.',
      keywords: 'Marca empleadora, propuesta de valor al empleado, reputación corporativa.'
    }
  ];

  const faqs = [
    {
      q: '¿Por qué debe medirse el ROI del onboarding de personal?',
      a: 'Medir el retorno de inversión (ROI) del onboarding permite justificar el presupuesto asignado ante la Dirección General y el departamento de Finanzas. Al demostrar cuantitativamente cómo la reestructuración de la inducción reduce la rotación temprana y acelera la curva de productividad, Capital Humano deja de ser visto como un centro de costos para posicionarse como un socio estratégico del negocio.'
    },
    {
      q: '¿De qué manera un onboarding desorganizado impacta negativamente a la cultura laboral?',
      a: 'El primer día de un colaborador es su ventana al alma de la organización. Si se le recibe en un entorno caótico, sin computadora lista, sin un espacio físico asignado y con líderes indiferentes, el colaborador asimilará que la empresa carece de orden, respeto e interés real por su plantilla. Esto mina su motivación inicial, sembrando desconfianza y un clima laboral adverso desde su incorporación.'
    },
    {
      q: '¿Qué peso tiene la NOM-035-STPS-2018 dentro de los objetivos de la inducción?',
      a: 'Tiene un peso legal y ético fundamental. La Secretaría del Trabajo (STPS) audita rigurosamente que las empresas identifiquen y prevengan los riesgos psicosociales en el trabajo. Un onboarding deficiente genera estrés severo e incertidumbre sobre las funciones a realizar, incumpliendo el requisito de propiciar un entorno favorable. Un onboarding estructurado es la primera gran evidencia de cumplimiento ante inspecciones.'
    }
  ];

  const relatedLinks = [
    { label: 'Onboarding en Tecnología', href: '/industrias/tecnologia/', icon: '💻' },
    { label: 'Onboarding en Manufactura', href: '/industrias/manufactura/', icon: '🏭' },
    { label: 'Onboarding en Sector Financiero', href: '/industrias/financiero/', icon: '🏦' },
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">🎯 Alineación de Objetivos Corporativos</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>
            Objetivos de Negocio en la Inducción de Personal
          </h1>
          <p>
            Estructurar un proceso de onboarding de excelencia no es solo un acto de cordialidad; es una decisión de negocio altamente estratégica. Conoce cómo alinear tu onboarding con los KPIs más importantes de tu organización en México.
          </p>
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </section>

      {/* HUB INTRODUCTION */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ color: 'var(--primary)', textAlign: 'left', marginTop: '0' }}>
              El Onboarding Estratégico como Catalizador del Éxito Organizacional
            </h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
              En el competitivo mercado laboral mexicano, los directores de Recursos Humanos cometen con frecuencia el error de considerar la inducción como un trámite administrativo aislado del negocio. Sin embargo, las organizaciones de alto desempeño entienden que el <strong>onboarding estratégico</strong> es el puente definitivo entre la adquisición de talento y la consecución de las metas de negocio del corporativo.
            </p>
            <p>
              Diseñar un programa de onboarding exitoso requiere alinear cada actividad de la bienvenida con un objetivo de negocio medible. Ya sea que tu empresa busque atajar una costosa fuga de personal en el periodo de prueba de 90 días, acelerar la curva de aprendizaje de sus ingenieros para aumentar la facturación, fortalecer su reputación como un excelente lugar para trabajar (<em>Employer Branding</em>), o blindar legalmente sus operaciones ante auditorías federales de la Secretaría del Trabajo mediante el estricto cumplimiento de la <strong>NOM-035-STPS-2018</strong>, la inducción formal y estructurada es el catalizador idóneo.
            </p>

            <blockquote style={{
              margin: '2rem 0',
              padding: '1.5rem 2rem',
              borderLeft: '4px solid var(--secondary)',
              background: 'var(--bg-soft)',
              fontStyle: 'italic',
              borderRadius: '0 var(--radius-md) var(--radius-md) 0'
            }}>
              "Cuando el onboarding de personal se alinea formalmente con los objetivos de la Dirección General, la rotación de talento temprana disminuye drásticamente, la satisfacción del clima laboral se incrementa en más de 30 puntos, y la organización adquiere una ventaja competitiva insuperable."
            </blockquote>

            <h3 style={{ marginTop: '2.5rem' }}>La transformación del Capital Humano de la mano de expertos</h3>
            <p>
              Lograr esta sofisticación corporativa requiere metodología, auditoría continua y una profunda comprensión de la psicología del trabajo aplicada al ecosistema nacional. Los líderes de talento en el país no recorren este camino en solitario. Colaboran activamente con firmas de consultoría especializadas en onboarding como <a href="https://talentoria.com/onboarding/" target="_blank" rel="noopener noreferrer"><strong>Talentoría</strong></a>, quienes aportan más de una década de experiencia auditando procesos de inducción, capacitando mentores bajo el Buddy Program y construyendo manuales interactivos de bienvenida de alto impacto.
            </p>

            <p style={{ marginBottom: '3rem' }}>
              A continuación, te invitamos a explorar de manera detallada cada uno de los cinco grandes objetivos estratégicos del onboarding de personal en México, con los que tu departamento de Capital Humano logrará rentabilizar sus contrataciones de manera inmediata:
            </p>
          </div>

          {/* GOALS CARD GRID */}
          <div className="card-grid" style={{ marginTop: '2rem' }}>
            {businessGoals.map((goal, i) => (
              <Link href={`/objetivos/${goal.slug}/`} key={i} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div className="card-icon">{goal.icon}</div>
                  <h3 style={{ fontSize: '1.3rem', margin: '0.5rem 0 0.8rem 0' }}>{goal.title}</h3>
                  <p style={{ flexGrow: 1, fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>{goal.desc}</p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', borderTop: '1px solid var(--border-light)', paddingTop: '1rem', marginBottom: '1.5rem' }}>
                    <strong>Keywords:</strong> {goal.keywords}
                  </div>
                  <span className="card-link" style={{ fontSize: '0.9rem', color: 'var(--secondary)', fontWeight: '600' }}>
                    Explorar objetivo estratégico →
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
      <FAQSection faqs={faqs} schemaId="objetivos-hub-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white" style={{ padding: '4rem 0', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <RelatedLinks title="Estrategias por Sector Industrial" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
