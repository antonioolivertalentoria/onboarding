import Link from 'next/link';
import FAQSection from './components/FAQSection';
import ContactForm from './components/ContactForm';
import ExpertCallout from './components/ExpertCallout';

export const metadata = {
  title: 'Onboarding de Personal en México — La Guía y Portal Definitivo de Inducción',
  description: 'Descubre el portal de recursos de onboarding #1 en México. Herramientas gratuitas, plantillas, calculadoras, guías especializadas y soporte metodológico para RRHH.',
  alternates: { canonical: 'https://guiaonboarding.com/' },
  openGraph: { url: 'https://guiaonboarding.com/' },
};

export default function Home() {
  const faqs = [
    { q: '¿Qué es el onboarding estratégico de personal?', a: 'El onboarding estratégico es un proceso continuo y estructurado de hasta 90 días enfocado en la integración cultural, social y técnica del nuevo talento. A diferencia de una inducción tradicional de un día, el onboarding estratégico reduce la rotación temprana, acelera la curva de aprendizaje y fomenta el compromiso real del nuevo colaborador.' },
    { q: '¿Cuál es la diferencia entre inducción y onboarding?', a: 'La inducción de personal es un trámite formal de carácter informativo y administrativo que suele durar de uno a tres días (firma de contratos, entrega de herramientas de trabajo y recorrido físico). El onboarding es un proceso adaptativo y relacional a mediano plazo (30, 60 o 90 días) diseñado para la asimilación profunda de la cultura laboral, objetivos comerciales de la posición y mentoría continua.' },
    { q: '¿Es obligatorio contar con un manual de inducción bajo la NOM-035?', a: 'Sí, bajo las disposiciones de la NOM-035-STPS-2018 relativas a la prevención de factores de riesgo psicosocial y la promoción de un entorno organizacional favorable, las empresas mexicanas deben formalizar sus procesos de bienvenida. Disponer de manuales claros de inducción al puesto y pre-onboarding documentado ayuda a evitar multas de la STPS y mitiga el estrés laboral.' }
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="hero-badge">📍 El Portal #1 de Onboarding en México</span>
              <h1 style={{ lineHeight: '1.15', color: '#fff' }}>
                Diseña un Onboarding de Impacto Estratégico
              </h1>
              <p>
                Recursos prácticos, guías de implementación profunda y herramientas gratuitas de inducción de personal para Recursos Humanos en México.
              </p>
              <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                <Link href="/herramientas/" className="btn btn-primary">
                  Herramientas Gratuitas
                </Link>
                <Link href="/guia-completa/" className="btn btn-secondary">
                  Leer Guía Completa
                </Link>
              </div>
            </div>
            
            <div className="hero-stats">
              {[
                { number: '82%', label: 'Mayor retención del talento (Glassdoor)' },
                { number: '+70%', label: 'Aumento en la productividad inicial' },
                { number: '90', label: 'Días recomendados del Buddy Program' },
                { number: '100%', label: 'Cumplimiento normativo NOM-035' },
              ].map((stat, i) => (
                <div className="stat-box" key={i}>
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE INTRO */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="hero-badge" style={{ background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
                Estrategia Organizacional
              </span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', color: 'var(--primary)' }}>
                Fideliza el Talento desde su Primer Día
              </h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                El primer día laboral suele ser estresante y caótico. Para las empresas en México, donde la rotación voluntaria durante el periodo de prueba representa pérdidas financieras críticas, estructurar un proceso ordenado no es un lujo: es una necesidad de supervivencia empresarial.
              </p>
              <p>
                Un verdadero proceso de <strong>onboarding estratégico</strong> alinea las expectativas del nuevo colaborador con los objetivos estratégicos de la dirección. A través de etapas claras y un acompañamiento continuo, logramos que la curva de aprendizaje se reduzca a la mitad mientras fortalecemos la marca empleadora (employer branding).
              </p>
              <p>
                Para lograr un impacto real y cumplir con las disposiciones oficiales de la Secretaría del Trabajo, las empresas líderes recurren a <a href="https://talentoria.com/onboarding/" target="_blank" rel="noopener noreferrer">consultoras de onboarding especializadas como Talentoría</a>, quienes diseñan manuales de bienvenida interactivos, capacitan mentores internos y auditan el proceso con metodologías de psicología del trabajo.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <Link href="/herramientas/generador-plan-onboarding/" className="btn btn-outline">
                  Generar Plan de Onboarding Gratis
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { icon: '🗺️', title: 'Roadmap por Etapas', text: 'Desde el Pre-Onboarding hasta la evaluación de los 90 días del periodo de prueba.' },
                { icon: '🚀', title: 'Productividad Rápida', text: 'El nuevo ingreso asimila sus tareas críticas de manera ágil y sin fricciones burocráticas.' },
                { icon: '🤝', title: 'Buddy Program Acreditado', text: 'Mentoría entre pares para brindar acompañamiento social, resolver dudas y acelerar la adaptabilidad.' },
                { icon: '⚖️', title: 'Alineación a NOM-035', text: 'Promueve el entorno organizacional favorable y previene factores de riesgo psicosocial.' }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', padding: '1.5rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', background: 'white' }}>
                  <span style={{ fontSize: '2rem', flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <h4 style={{ margin: '0 0 0.4rem 0', fontFamily: 'var(--font-header)', fontSize: '1.05rem', color: 'var(--primary)' }}>{item.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS PORTAL */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="hero-badge">Pilares de Onboarding</span>
            <h2>Recursos y Categorías de Inducción de Personal</h2>
            <p style={{ maxWidth: '650px', margin: '0 auto', color: 'var(--text-muted)' }}>
              Explora nuestro ecosistema de contenido diseñado para profesionalizar cada arista del proceso de integración de talento.
            </p>
          </div>

          <div className="card-grid">
            {[
              { icon: '🗓️', title: 'Etapas del Onboarding', desc: 'Pre-onboarding, bienvenida cultural, inducción técnica, buddy program y evaluación de 90 días.', href: '/etapas/' },
              { icon: '⚙️', title: 'Modalidades de Inducción', desc: 'Guías para estructurar procesos de onboarding presencial, remoto, híbrido y 100% digital.', href: '/modalidades/' },
              { icon: '🧮', title: 'Herramientas y Calculadoras', desc: '10 herramientas interactivas gratuitas: generadores de planes, checklists y calculadoras de ROI.', href: '/herramientas/' },
              { icon: '🏭', title: 'Guías por Sector Industrial', desc: 'Estrategias a la medida para industrias de tecnología, manufactura, retail, finanzas y salud.', href: '/industrias/' },
              { icon: '🎯', title: 'Objetivos de Negocio', desc: 'Cómo alinear la inducción para reducir la rotación, elevar productividad y cumplir la NOM-035.', href: '/objetivos/' },
              { icon: '✍️', title: 'Blog y Biblioteca RRHH', desc: 'Artículos de investigación, mejores prácticas, marcos legales y tendencias del mercado laboral.', href: '/blog/' },
            ].map((pillar, i) => (
              <Link href={pillar.href} key={i} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card">
                  <div className="card-icon">{pillar.icon}</div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                  <span className="card-link">Explorar pilar →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK ROADMAP STAGES */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="hero-badge">Alineación Metodológica</span>
            <h2>Las Fases Clave del Proceso de Onboarding</h2>
            <p style={{ maxWidth: '650px', margin: '0 auto', color: 'var(--text-muted)' }}>
              El onboarding no concluye el primer día; es un viaje continuo estructurado en tres momentos fundamentales.
            </p>
          </div>

          <div className="timeline">
            {[
              { num: '1', title: 'Pre-Onboarding', desc: 'Acciones clave desde la firma de la oferta laboral hasta el día previo a su incorporación. Incluye la logística de equipos y preparación de accesos.' },
              { num: '2', title: 'Inducción Cultural', desc: 'Inmersión profunda en la filosofía corporativa, valores, código de conducta ética y socialización inicial con la plantilla de trabajo.' },
              { num: '3', title: 'Inducción Técnica', desc: 'Entrenamiento específico de las funciones del puesto, uso de herramientas informáticas y KPIs de rendimiento esperados.' }
            ].map((step, idx) => (
              <div className="timeline-step" key={idx}>
                <div className="timeline-badge">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TOOLS */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
            <span className="hero-badge">Aplicaciones Gratuitas</span>
            <h2>Herramientas Interactivas Destacadas</h2>
            <p style={{ maxWidth: '650px', margin: '0 auto', color: 'var(--text-muted)' }}>
              Optimiza tus procesos y calcula métricas clave con nuestras aplicaciones automatizadas client-side.
            </p>
          </div>

          <div className="card-grid">
            {[
              { icon: '📋', title: 'Generador de Plan de Onboarding', desc: 'Genera un roadmap semanal interactivo de bienvenida personalizado.', href: '/herramientas/generador-plan-onboarding/' },
              { icon: '🧮', title: 'Calculadora de Costo de Rotación', desc: 'Calcula el costo real que tiene para tu empresa la pérdida temprana de talento.', href: '/herramientas/calculadora-costo-rotacion/' },
              { icon: '💸', title: 'Calculadora de ROI de Onboarding', desc: 'Justifica ante el departamento de finanzas el retorno de inversión en inducción.', href: '/herramientas/calculadora-roi-onboarding/' },
              { icon: '📝', title: 'Checklist Personalizable del Primer Día', desc: 'Arma una lista interactiva de tareas esenciales para el día de ingreso.', href: '/herramientas/checklist-primer-dia/' },
            ].map((tool, i) => (
              <Link href={tool.href} key={i} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card">
                  <div className="card-icon">{tool.icon}</div>
                  <h3>{tool.title}</h3>
                  <p>{tool.desc}</p>
                  <span className="card-link">Abrir herramienta →</span>
                </div>
              </Link>
            ))}
          </div>

          <ExpertCallout variant="banner" />
        </div>
      </section>

      {/* FAQs ACCORDION */}
      <FAQSection faqs={faqs} />

      {/* CONTACT DIAGNOSTIC */}
      <section className="section section-alt" id="contacto">
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="hero-badge">Contacto y Consultoría</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                Estructura un Proceso Profesional de la Mano de Expertos
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Las herramientas y guías gratuitas de este portal son excelentes para diagnósticos preliminares y mejoras puntuales.
              </p>
              <p>
                Sin embargo, si tu organización requiere un rediseño de raíz, integraciones robustas de LMS, programas corporativos de Buddy Program o una auditoría integral, solicita una sesión de asesoría estratégica sin costo.
              </p>
              
              <ul className="contact-info-list">
                <li className="contact-info-item">
                  <span className="contact-info-icon">📍</span>
                  <span>Cobertura en toda la República Mexicana</span>
                </li>
                <li className="contact-info-item">
                  <span className="contact-info-icon">🏢</span>
                  <span>Soluciones para sectores Corporativo, Retail, Salud e Industrial</span>
                </li>
                <li className="contact-info-item">
                  <span className="contact-info-icon">🚀</span>
                  <span>Acompañamiento metodológico con respaldo de Talentoría</span>
                </li>
              </ul>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
