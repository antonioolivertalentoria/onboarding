import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQSection from '../components/FAQSection';
import RelatedLinks from '../components/RelatedLinks';
import ExpertCallout from '../components/ExpertCallout';

export const metadata = {
  title: 'Etapas del Onboarding Estratégico: Guía y Fases de Inducción',
  description: 'Descubre las 6 etapas críticas del onboarding de personal. Desde el pre-onboarding hasta la evaluación de los 90 días y el offboarding estratégico en México.',
  alternates: { canonical: 'https://guiaonboarding.com/etapas/' },
  openGraph: { url: 'https://guiaonboarding.com/etapas/' },
};

export default function EtapasHub() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Etapas del Onboarding' },
  ];

  const stagesList = [
    {
      num: '1',
      title: 'Pre-Onboarding',
      desc: 'El lapso transcurrido entre la firma del contrato y el primer día oficial de labores.',
      detail: 'Fase de preparación operativa y logística (accesos, equipos, documentación legal) enfocada en reducir la ansiedad inicial del colaborador y proyectar una imagen corporativa formal y organizada.',
      href: '/etapas/pre-onboarding/',
      icon: '📬'
    },
    {
      num: '2',
      title: 'Inducción Corporativa (Cultural)',
      desc: 'Alineación e inmersión en la identidad, historia y filosofía de la compañía.',
      detail: 'Momento de transmitir el propósito corporativo, la misión, los valores organizacionales, el reglamento de ética, la estructura general (organigrama) y el marco general de la NOM-035 para asegurar la asimilación de la cultura.',
      href: '/etapas/induccion-corporativa/',
      icon: '🏢'
    },
    {
      num: '3',
      title: 'Inducción al Puesto (Técnica)',
      desc: 'Capacitación específica en las responsabilidades, sistemas y KPIs de la posición.',
      detail: 'El entrenamiento técnico donde se definen objetivos claros, se asignan herramientas especializadas de software y se acompaña de forma estructurada en las tareas operativas diarias para reducir fricciones técnicas.',
      href: '/etapas/induccion-al-puesto/',
      icon: '⚙️'
    },
    {
      num: '4',
      title: 'Buddy Program (Acompañamiento)',
      desc: 'Socialización e integración acelerada de la mano de un compañero mentor experimentado.',
      detail: 'Un programa de tutoría informal pero estructurada entre pares que facilita la adaptación al equipo de trabajo, disipa dudas sobre la dinámica real diaria y promueve relaciones interpersonales de confianza.',
      href: '/etapas/buddy-program/',
      icon: '🤝'
    },
    {
      num: '5',
      title: 'Evaluación del Periodo de Prueba',
      desc: 'Seguimiento metódico del desempeño a los 30, 60 y 90 días de la contratación.',
      detail: 'Monitoreo formal alineado a las expectativas de la LFT (Ley Federal del Trabajo). Se analizan competencias técnicas, adaptabilidad social y se recaba retroalimentación cruzada para decidir la continuidad del contrato.',
      href: '/etapas/evaluacion-periodo-prueba/',
      icon: '🎯'
    },
    {
      num: '6',
      title: 'Offboarding Estratégico',
      desc: 'Desvinculación digna y recolección de retroalimentación constructiva.',
      detail: 'El cierre ordenado y respetuoso del ciclo laboral que protege la marca empleadora (employer branding), gestiona la entrega de activos corporativos y genera información valiosa a través de la entrevista de salida.',
      href: '/etapas/offboarding/',
      icon: '🚪'
    }
  ];

  const relatedLinks = [
    { label: 'Onboarding Remoto', href: '/modalidades/onboarding-remoto/', icon: '🌐' },
    { label: 'Onboarding Híbrido', href: '/modalidades/onboarding-hibrido/', icon: '🏢' },
    { label: 'Onboarding Digital', href: '/modalidades/onboarding-digital/', icon: '📱' },
    { label: 'Calculadora de ROI de Onboarding', href: '/herramientas/calculadora-roi-onboarding/', icon: '💸' }
  ];

  const faqs = [
    {
      q: '¿Por qué el onboarding debe estructurarse en múltiples etapas?',
      a: 'Saturar a un colaborador con información técnica, administrativa y social en su primer día genera sobrecarga cognitiva y estrés laboral. Estructurar el proceso en fases (como pre-onboarding, inducción corporativa, técnica y acompañamiento) permite que el aprendizaje sea gradual, efectivo, y esté alineado con el cumplimiento de la NOM-035.'
    },
    {
      q: '¿Cuánto tiempo debe durar idealmente un programa de onboarding?',
      a: 'Un programa formal y estratégico debe extenderse al menos durante los primeros 90 días (el periodo de prueba legal típico en México). Organizaciones con roles de alta complejidad extienden sus fases de seguimiento y mentoría hasta los 6 meses para garantizar la completa autonomía y el dominio del rol.'
    },
    {
      q: '¿Cuál es la diferencia real entre inducción de personal y onboarding?',
      a: 'La inducción es una actividad meramente de carácter informativo y administrativo que suele durar entre 1 y 3 días. El onboarding es un proceso integral de adaptación, asimilación cultural y aprendizaje técnico a mediano plazo (de 30 a 90 días) diseñado para la retención y la aceleración de la productividad.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Metodología y Procesos</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Las Fases Críticas del Onboarding de Personal</h1>
          <p>
            Estructura un proceso completo de integración que reduzca la rotación temprana, acelere la productividad del nuevo talento y asegure el cumplimiento normativo en México.
          </p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="container" style={{ marginTop: '2rem' }}>
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      {/* CORE TEXT CONTENT SECTION */}
      <section className="section bg-white" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            
            <h2>El Impacto de un Onboarding Estructurado en las Empresas Mexicanas</h2>
            <p>
              El mercado laboral actual en México exige un enfoque de atracción y retención de talento sumamente ágil y humanizado. Tradicionalmente, la "inducción" de personal se reducía a un trámite puramente administrativo y a un recorrido físico de diez minutos por las oficinas el primer día. Las estadísticas demuestran que este método tradicional ya no es suficiente: de acuerdo con firmas como Glassdoor, un proceso de incorporación debidamente estructurado mejora la retención de los nuevos colaboradores hasta en un <strong>82%</strong> y su productividad inicial en más de un <strong>70%</strong>.
            </p>
            <p>
              La deserción en el periodo de prueba representa no solo una pérdida financiera importante en reclutamiento y capacitación, sino también un factor de inestabilidad para los equipos internos y un indicador preocupante ante la <strong>NOM-035-STPS-2018</strong>. Cuando un colaborador renuncia durante sus primeros 90 días, la principal razón suele ser una desconexión total con las expectativas del puesto o una nula integración sociocultural en la organización.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "El éxito del talento no depende únicamente de sus capacidades individuales, sino del ecosistema de soporte que la empresa le brinda desde el momento en que acepta la oferta de empleo. Un onboarding estratégico no es un evento de un día, es un proceso continuo que define la relación laboral."
            </blockquote>

            <h2>La Metodología de las "4 Cs" de la Inducción</h2>
            <p>
              La literatura clásica de Recursos Humanos, en especial la impulsada por la Dra. Talya Bauer de la Sociedad para la Gestión de Recursos Humanos (SHRM), establece que un onboarding estratégico debe cubrir cuatro dimensiones fundamentales denominadas <strong>las 4 Cs</strong>:
            </p>
            <ul>
              <li>
                <strong>Cumplimiento (Compliance):</strong> Corresponde al entendimiento básico de los aspectos administrativos, legales y políticas internas de la organización.
              </li>
              <li>
                <strong>Claridad (Clarification):</strong> Consiste en asegurar que el colaborador comprenda a cabalidad las responsabilidades de su puesto, sus KPIs (indicadores de rendimiento) y cómo su labor contribuye a los objetivos del negocio.
              </li>
              <li>
                <strong>Cultura (Culture):</strong> Se refiere a la inmersión profunda en la filosofía organizacional, la historia corporativa, los valores éticos y el lenguaje informal del centro de trabajo.
              </li>
              <li>
                <strong>Conexión (Connection):</strong> Implica la generación de relaciones interpersonales de confianza con el resto del equipo de trabajo y los líderes clave del negocio, fundamental para fomentar el sentido de pertenencia.
              </li>
            </ul>

            <p>
              Para implementar estas dimensiones con total eficacia, las organizaciones deben fragmentar el viaje de bienvenida en etapas bien delimitadas. A continuación, exploraremos cada una de las <strong>6 fases fundamentales</strong> del proceso de onboarding.
            </p>

            <h2>El Ecosistema Completo: Las 6 Etapas Fundamentales</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '3rem', marginBottom: '3rem' }}>
              {stagesList.map((stage) => (
                <div key={stage.num} style={{ border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', padding: '2rem', background: '#ffffff', boxShadow: 'var(--shadow-sm)', display: 'flex', gap: '1.5rem' }}>
                  <span style={{ fontSize: '2.5rem', lineHeight: '1', flexShrink: 0 }}>{stage.icon}</span>
                  <div>
                    <h3 style={{ marginTop: '0', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--secondary)' }}>{stage.num}.</span> {stage.title}
                    </h3>
                    <p style={{ fontWeight: '600', color: 'var(--text-main)', marginBottom: '0.5rem' }}>{stage.desc}</p>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{stage.detail}</p>
                    <Link href={stage.href} className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                      Leer Guía de {stage.title} →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <h2>Comparativa Estratégica de las Etapas del Onboarding</h2>
            <p>
              Para los líderes de Capital Humano encargados de diseñar y justificar presupuestos, a continuación se presenta una matriz sintética del ciclo de vida del onboarding:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Etapa</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Objetivo Primario</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Duración Recomendada</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Dueño del Proceso</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Métrica de Éxito (KPI)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Pre-Onboarding</td>
                    <td style={{ padding: '1rem' }}>Logística operativa y administrativa antes del primer día.</td>
                    <td style={{ padding: '1rem' }}>Desde la oferta hasta el día 0.</td>
                    <td style={{ padding: '1rem' }}>Reclutamiento / Operaciones</td>
                    <td style={{ padding: '1rem' }}>Tasa de deserción pre-ingreso</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Inducción Cultural</td>
                    <td style={{ padding: '1rem' }}>Inmersión filosófica, valores y NOM-035.</td>
                    <td style={{ padding: '1rem' }}>Días 1 a 3.</td>
                    <td style={{ padding: '1rem' }}>Cultura y Desarrollo Humano</td>
                    <td style={{ padding: '1rem' }}>Comprensión cultural (Examen)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Inducción al Puesto</td>
                    <td style={{ padding: '1rem' }}>Dominio de herramientas técnicas y tareas críticas.</td>
                    <td style={{ padding: '1rem' }}>Semanas 1 a 4.</td>
                    <td style={{ padding: '1rem' }}>Líder Directo / Supervisor</td>
                    <td style={{ padding: '1rem' }}>Curva de productividad (%)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Buddy Program</td>
                    <td style={{ padding: '1rem' }}>Socialización informal y apoyo operativo.</td>
                    <td style={{ padding: '1rem' }}>Primeros 30 a 90 días.</td>
                    <td style={{ padding: '1rem' }}>Mentor asignado / Par técnico</td>
                    <td style={{ padding: '1rem' }}>Grado de satisfacción y socialización</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Evaluación del Periodo</td>
                    <td style={{ padding: '1rem' }}>Validación de capacidades técnicas y culturales.</td>
                    <td style={{ padding: '1rem' }}>Días 30, 60 y 90.</td>
                    <td style={{ padding: '1rem' }}>Capital Humano / Dirección</td>
                    <td style={{ padding: '1rem' }}>Tasa de retención al primer año</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Offboarding</td>
                    <td style={{ padding: '1rem' }}>Cierre respetuoso del ciclo, retroalimentación.</td>
                    <td style={{ padding: '1rem' }}>Últimas 2 semanas.</td>
                    <td style={{ padding: '1rem' }}>Relaciones Laborales / RRHH</td>
                    <td style={{ padding: '1rem' }}>eNPS (Net Promoter Score) de salida</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>Alineación Estratégica con la NOM-035-STPS-2018</h2>
            <p>
              En México, la implementación de un proceso formal de inducción no es únicamente un asunto de buenas prácticas empresariales o cultura interna: es una disposición obligatoria en el marco de la <strong>Norma Oficial Mexicana NOM-035-STPS-2018</strong>. Esta norma regula los factores de riesgo psicosocial en el entorno laboral y busca garantizar un entorno de trabajo favorable.
            </p>
            <p>
              Uno de los principales desencadenantes del estrés laboral severo y la ansiedad en los trabajadores es el denominado "conflicto de rol" o la nula claridad en las responsabilidades asociadas al puesto de trabajo. Cuando un colaborador nuevo ingresa a una empresa y es abandonado en su escritorio sin herramientas adecuadas, sin una explicación formal de sus responsabilidades y sin canales claros de comunicación, la empresa está propiciando un factor de riesgo psicosocial crítico.
            </p>
            <p>
              Al formalizar la <strong>inducción al puesto</strong> y la <strong>inducción corporativa</strong>, la organización documenta con evidencias fehacientes ante la inspección de la STPS que cumple con:
            </p>
            <ol>
              <li>La delimitación clara de responsabilidades y la capacitación necesaria para el desarrollo adecuado de las actividades laborales encomendadas.</li>
              <li>La promoción de la socialización y el soporte social en el centro de trabajo (mediante programas estructurados como el Buddy Program).</li>
              <li>La comunicación abierta de las políticas de prevención de violencia laboral y el código de ética corporativo (presentados formalmente en la inducción cultural).</li>
            </ol>

            <p style={{ marginTop: '2rem' }}>
              En conclusión, diseñar y ejecutar un onboarding estructurado en fases asegura la estabilidad operativa del negocio, resguarda el clima de los equipos de trabajo, incrementa notablemente la productividad y brinda un blindaje legal integral ante posibles multas y revisiones de las autoridades del trabajo en México.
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
      <FAQSection faqs={faqs} schemaId="etapas-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Navega por las Modalidades de Onboarding" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
