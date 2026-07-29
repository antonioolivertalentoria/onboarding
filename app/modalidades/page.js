import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQSection from '../components/FAQSection';
import RelatedLinks from '../components/RelatedLinks';
import ExpertCallout from '../components/ExpertCallout';

export const metadata = {
  title: 'Modalidades de Onboarding: Presencial, Híbrido y Digital',
  description: 'Compara las modalidades de onboarding de personal en México. Diseña flujos de integración presenciales, remotos, híbridos y digitales de alto impacto.',
  alternates: { canonical: 'https://guiaonboarding.com/modalidades/' },
  openGraph: { url: 'https://guiaonboarding.com/modalidades/' },
};

export default function ModalidadesHub() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Modalidades de Onboarding' },
  ];

  const modalitiesList = [
    {
      num: '1',
      title: 'Onboarding Remoto',
      desc: 'Integración 100% a distancia para colaboradores distribuidos geográficamente.',
      detail: 'Foco en la comunicación asíncrona, entrega previa de herramientas a domicilio, inmersión virtual interactiva y soporte constante vía videollamada para contrarrestar el aislamiento físico.',
      href: '/modalidades/onboarding-remoto/',
      icon: '🌐'
    },
    {
      num: '2',
      title: 'Onboarding Híbrido',
      desc: 'El balance perfecto entre sesiones presenciales clave y trabajo virtual en casa.',
      detail: 'Combina la calidez del primer día en oficinas corporativas (socialización) con la flexibilidad y autonomía del autoaprendizaje digital estructurado desde el hogar.',
      href: '/modalidades/onboarding-hibrido/',
      icon: '🏢'
    },
    {
      num: '3',
      title: 'Onboarding Presencial',
      desc: 'El modelo tradicional de interacción directa en las oficinas físicas.',
      detail: 'Altamente efectivo para puestos industriales, operativos, de manufactura y retail, maximizando el contacto cara a cara, el aprendizaje empírico inmediato y la socialización en sitio.',
      href: '/modalidades/onboarding-presencial/',
      icon: '🤝'
    },
    {
      num: '4',
      title: 'Onboarding Digital',
      desc: 'Automatización integral del proceso mediante plataformas LMS y software de RRHH.',
      detail: 'Diseñado para empresas en crecimiento exponencial que buscan estandarizar la bienvenida con módulos interactivos autoregulados, videos grabados, firmas electrónicas y check-ins automatizados.',
      href: '/modalidades/onboarding-digital/',
      icon: '📱'
    }
  ];

  const relatedLinks = [
    { label: 'Pre-Onboarding', href: '/etapas/pre-onboarding/', icon: '📬' },
    { label: 'Buddy Program', href: '/etapas/buddy-program/', icon: '🤝' },
    { label: 'Evaluación del Periodo de Prueba', href: '/etapas/evaluacion-periodo-prueba/', icon: '🎯' },
    { label: 'Calculadora de ROI de Onboarding', href: '/herramientas/calculadora-roi-onboarding/', icon: '💸' }
  ];

  const faqs = [
    {
      q: '¿Cómo elegir la mejor modalidad de onboarding para mi empresa?',
      a: 'La elección depende de tres factores: el esquema de trabajo oficial de la posición (presencial, híbrido o WFH), el tamaño de la plantilla a integrar y la infraestructura tecnológica de la empresa. Puestos industriales requieren onboarding presencial; perfiles de tecnología, remoto o híbrido apoyados en herramientas digitales.'
    },
    {
      q: '¿Qué peso tiene la NOM-037 de teletrabajo en los procesos de inducción?',
      a: 'La NOM-037-STPS-2023 exige capacitar al trabajador bajo Home Office sobre seguridad, ergonomía y condiciones de salud física. Los programas de onboarding remoto e híbrido en México deben incorporar obligatoriamente módulos digitales de capacitación y checklist de seguridad de Home Office en su primera semana.'
    },
    {
      q: '¿Es posible automatizar por completo el onboarding digital y prescindir de la interacción humana?',
      a: 'No es recomendable. Automatizar los trámites y lecturas mediante plataformas digitales (LMS) agiliza los procesos enormemente, pero el componente emocional y de socialización sigue siendo indispensable. El onboarding digital exitoso debe complementarse con sesiones de bienvenida en vivo e integraciones como el Buddy Program.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Modelos de Trabajo</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Las Modalidades de Onboarding de Personal</h1>
          <p>
            Adapta la inducción al nuevo entorno laboral de tu organización. Compara y diseña flujos estratégicos de bienvenida adaptados para entornos presenciales, remotos, híbridos y digitales.
          </p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="container" style={{ marginTop: '2rem' }}>
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      {/* MAIN TEXT CONTENT */}
      <section className="section bg-white" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            
            <h2>La Evolución del Onboarding ante los Nuevos Modelos Laborales</h2>
            <p>
              El mercado de trabajo a nivel global y especialmente en México ha experimentado una transformación sin precedentes en la última década. La irrupción forzada del trabajo a distancia (Home Office), la consolidación de esquemas híbridos flexibles y el avance vertiginoso de las herramientas de tecnología corporativa han cambiado de raíz las reglas de la atracción y retención del talento. 
            </p>
            <p>
              En este escenario, el proceso de bienvenida y capacitación inicial ya no puede plantearse de una sola forma. Una organización que antes reunía de forma obligatoria a todos sus nuevos ingresos en un salón de juntas para una sesión presencial de 8 horas, hoy se enfrenta al reto de integrar a ingenieros de software en Guadalajara, analistas de finanzas en Monterrey y líderes comerciales en Ciudad de México, de manera simultánea e igual de efectiva.
            </p>
            <p>
              Diseñar un programa de <strong>onboarding estratégico</strong> competitivo exige elegir y dominar la modalidad que mejor se alinee al modelo operativo del negocio, a la naturaleza de los puestos y a la cultura interna. Una mala elección de modalidad genera desorientación, baja productividad y la lamentable pérdida de valioso talento en sus primeros 90 días.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "El onboarding ya no es un espacio geográfico al que acudimos; es una experiencia integral que asimilamos. La modalidad elegida debe garantizar que el sentido de pertenencia y la claridad técnica se transmitan con la misma potencia en la oficina o a mil kilómetros de distancia."
            </blockquote>

            <h2>Las 4 Modalidades de Bienvenida Organizacional</h2>
            <p>
              A continuación se describen las cuatro principales modalidades y su enfoque actual de cara a la retención de talento y la marca empleadora:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '3.5rem', marginBottom: '3.5rem' }}>
              {modalitiesList.map((mod) => (
                <div key={mod.num} style={{ border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', padding: '2rem', background: '#ffffff', boxShadow: 'var(--shadow-sm)', display: 'flex', gap: '1.5rem' }}>
                  <span style={{ fontSize: '2.5rem', lineHeight: '1', flexShrink: 0 }}>{mod.icon}</span>
                  <div>
                    <h3 style={{ marginTop: '0', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--secondary)' }}>{mod.num}.</span> {mod.title}
                    </h3>
                    <p style={{ fontWeight: '600', color: 'var(--text-main)', marginBottom: '0.5rem' }}>{mod.desc}</p>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{mod.detail}</p>
                    <Link href={mod.href} className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                      Leer Guía de {mod.title} →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <h2>Matriz Comparativa de las Modalidades de Onboarding</h2>
            <p>
              Para los directores de Recursos Humanos y líderes de Capital Humano en busca de tomar decisiones metodológicas informadas, a continuación se presenta una matriz comparativa profunda de cada formato de integración:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Modalidad</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Ideal para Puestos</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Tecnología Requerida</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Nivel de Socialización</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Mayor Riesgo Operativo</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Remoto</td>
                    <td style={{ padding: '1rem' }}>Tecnología, Consultoría, Call Centers, Administrativos.</td>
                    <td style={{ padding: '1rem' }}>LMS, Teams/Slack, Firma Digital, VPN de seguridad.</td>
                    <td style={{ padding: '1rem', color: 'var(--accent)', fontWeight: 'bold' }}>Moderado</td>
                    <td style={{ padding: '1rem' }}>Desconexión emocional y aislamiento físico.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Híbrido</td>
                    <td style={{ padding: '1rem' }}>Perfiles corporativos, Finanzas, Marketing, Operaciones.</td>
                    <td style={{ padding: '1rem' }}>Plataformas híbridas, calendarios en la nube, LMS.</td>
                    <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: 'bold' }}>Alto</td>
                    <td style={{ padding: '1rem' }}>Confusión de agendas o actividades mal coordinadas.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Presencial</td>
                    <td style={{ padding: '1rem' }}>Operarios, Manufactura, Retail, Personal de Salud, Logística.</td>
                    <td style={{ padding: '1rem' }}>Bajo (Proyectores, manuales físicos de bienvenida).</td>
                    <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: 'bold' }}>Máximo</td>
                    <td style={{ padding: '1rem' }}>Ineficiencia de tiempo por trámites burocráticos.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Digital</td>
                    <td style={{ padding: '1rem' }}>Empresas en hipercrecimiento, Startups, Alta escala.</td>
                    <td style={{ padding: '1rem' }}>LMS robusto, automatizaciones de RRHH, chatbots.</td>
                    <td style={{ padding: '1rem', color: 'var(--accent)', fontWeight: 'bold' }}>Bajo</td>
                    <td style={{ padding: '1rem' }}>Falta de calidez y excesiva despersonalización.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>El Impacto de la NOM-037 de Teletrabajo en la Inducción</h2>
            <p>
              Para las organizaciones mexicanas, las modalidades de onboarding remoto e híbrido no solo deben responder a criterios de eficiencia o conectividad digital. Desde la entrada en vigor obligatoria de la <strong>Norma Oficial Mexicana NOM-037-STPS-2023</strong> (denominada popularmente como la ley de Home Office), regularizar la inducción de los colaboradores a distancia posee implicaciones jurídicas fundamentales.
            </p>
            <p>
              La NOM-037 establece que los patrones tienen la obligación estricta de proporcionar a los colaboradores que realicen teletrabajo (más del 40% de su jornada laboral mensual desde casa) condiciones seguras e higiénicas para desempeñar sus funciones. Esto exige que durante el proceso de **onboarding y pre-onboarding**, la empresa debe obligatoriamente:
            </p>
            <ol>
              <li>Proporcionar y capacitar formalmente al trabajador en materia de <strong>prevención de riesgos físicos y ergonómicos</strong> asociados al Home Office.</li>
              <li>Aplicar de forma oficial una <strong>Lista de Verificación de las Condiciones de Seguridad y Salud</strong> en el lugar asignado para laborar por el colaborador en su casa.</li>
              <li>Asegurar que el colaborador firme los convenios y anexos de teletrabajo correspondientes a las disposiciones de ley de la LFT.</li>
            </ol>
            <p>
              Integrar estos requisitos regulatorios directamente en los módulos interactivos del onboarding digital de la empresa brinda a Recursos Humanos la certeza de cumplir a cabalidad con las normativas federales ante cualquier auditoría e inspección oficial.
            </p>

            <p style={{ marginTop: '2rem' }}>
              En suma, cada modalidad de onboarding posee ventajas operativas únicas y retos específicos de socialización. Sintonizar el formato de bienvenida adecuado de la mano de tecnologías ágiles y un soporte metodológico robusto garantiza una acelerada curva de productividad laboral y un entorno organizacional favorable que blinda y consolida a tu marca empleadora en el mercado nacional.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERT CALLOUT BANNER */}
      <section className="section bg-white" style={{ padding: '0 0 6rem 0' }}>
        <div className="container">
          <ExpertCallout variant="banner" />
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection faqs={faqs} schemaId="modalidades-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora las Etapas Críticas del Onboarding" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
