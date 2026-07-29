import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Onboarding Presencial: Guía de Inducción de Personal en Sitio',
  description: 'Aprende a estructurar un onboarding presencial de alto impacto. Ideal para industrias de manufactura, retail, logística y salud en México. Asegura la NOM-019.',
  alternates: { canonical: 'https://guiaonboarding.com/modalidades/onboarding-presencial/' },
  openGraph: { url: 'https://guiaonboarding.com/modalidades/onboarding-presencial/' },
};

export default function OnboardingPresencialPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Modalidades de Onboarding', href: '/modalidades/' },
    { label: 'Onboarding Presencial' },
  ];

  const inOfficeChecklist = [
    {
      fase: 'Pre-Día 1: Logística de Instalaciones',
      acciones: 'Confirmar limpieza y montaje del escritorio físico; verificar funcionamiento del teléfono y papelería base; notificar al área de recepción y seguridad sobre la llegada del colaborador.',
      responsable: 'Administración / Capital Humano'
    },
    {
      fase: 'Día 1: Recibimiento y Socialización',
      acciones: 'Recepción en puerta a la hora de ingreso; entrega física del Kit de Bienvenida y manuales; recorrido de instalaciones (baños, comedor, salidas de emergencia); almuerzo grupal.',
      responsable: 'Buddy / Líder Directo'
    },
    {
      fase: 'Semana 1: Capacitación Técnica e Higiene',
      acciones: 'Sesiones de adiestramiento en sitio; capacitación de seguridad física y uso de EPP; presentación formal frente a los directivos de planta; evaluaciones iniciales en persona.',
      responsable: 'Supervisor / Coordinador de Seguridad'
    },
    {
      fase: 'Mes 1: Evaluación y Seguimiento de Campo',
      acciones: 'Sesión presencial de retroalimentación de 30 días; auditoría técnica de los primeros entregables operativos; firma presencial de conformidades del puesto.',
      responsable: 'Líder Directo / RRHH'
    }
  ];

  const relatedLinks = [
    { label: 'Onboarding Híbrido', href: '/modalidades/onboarding-hibrido/', icon: '🏢' },
    { label: 'Onboarding Digital', href: '/modalidades/onboarding-digital/', icon: '📱' },
    { label: 'Inducción al Puesto', href: '/etapas/induccion-al-puesto/', icon: '⚙️' },
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' }
  ];

  const faqs = [
    {
      q: '¿Por qué el onboarding presencial sigue siendo insustituible en ciertos sectores?',
      a: 'En sectores como manufactura, salud, retail y logística, las funciones exigen el dominio físico de maquinaria, equipos médicos, trato directo con clientes en piso o manipulación de mercancías. La capacitación presencial y en vivo garantiza que el aprendizaje sea empírico, seguro y bajo la supervisión directa de expertos.'
    },
    {
      q: '¿Qué es el "Síndrome de la Recepción Vacía" y cómo evitarlo?',
      a: 'Ocurre cuando el nuevo ingreso llega a las oficinas el primer día y el recepcionista no sabe de quién se trata, el líder no ha llegado y su escritorio está lleno de cajas o papelería vieja. Esto se evita notificando formalmente a recepción con 48 horas de antelación y asignando al Buddy para recibirlo en la puerta.'
    },
    {
      q: '¿Cómo influye la NOM-019-STPS en el onboarding presencial?',
      a: 'La NOM-019 exige la integración de las Comisiones de Seguridad e Higiene. Durante el onboarding presencial, es obligatorio capacitar al colaborador en sitio sobre los riesgos de accidentes, el uso adecuado del Equipo de Protección Personal (EPP) y la ubicación de extintores y salidas de evacuación.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Modalidad en Sitio</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Onboarding Presencial: Conexión Cara a Cara</h1>
          <p>
            Maximiza el impacto de la interacción humana en vivo y el aprendizaje empírico inmediato. Diseña experiencias presenciales inmersivas y seguras para los sectores industrial, retail y salud en México.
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
            
            <h2>El Valor Invaluable del Contacto Físico en el Trabajo</h2>
            <p>
              A pesar del avance vertiginoso de los esquemas digitales de teletrabajo y de las plataformas LMS en la nube, el formato tradicional cara a cara sigue siendo el motor de integración más potente para la asimilación sociocultural. El <strong>onboarding presencial</strong> es la modalidad en la cual la totalidad de las actividades de bienvenida, inducción cultural, adiestramiento en el puesto y socialización se ejecutan de manera física en el centro de trabajo.
            </p>
            <p>
              Para una amplia gama de sectores económicos claves en la República Mexicana —tales como la manufactura en plantas del norte del país, el retail en tiendas de consumo masivo, la industria de la hospitalidad, la logística de centros de distribución y el sector salud—, el onboarding presencial no es opcional: es la <strong>única vía viable y segura</strong> de integrar y resguardar al colaborador.
            </p>
            <p>
              El aprendizaje empírico (aprender haciendo), el contacto inmediato y espontáneo en las instalaciones físicas y la capacidad de los líderes de brindar retroalimentación correctiva en vivo durante las tareas prácticas diarias, dotan a esta modalidad de una calidez y eficacia sumamente difíciles de igualar en entornos virtuales.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "En la inducción de personal, nada sustituye al apretón de manos, al recorrido por la planta y al almuerzo de bienvenida en vivo. El onboarding presencial es el formato idóneo para generar relaciones interpersonales de confianza profunda de manera acelerada."
            </blockquote>

            <h2>Sectores e Industrias con Onboarding Presencial Obligatorio</h2>
            <p>
              Existen industrias específicas donde la presencia física del nuevo colaborador desde el primer día es una necesidad imperiosa para el negocio y su seguridad:
            </p>
            
            <h3>1. Industria de la Manufactura y Plantas Industriales</h3>
            <p>
              En el sector manufacturero, el colaborador debe dominar el uso de maquinaria pesada, herramientas neumáticas o líneas de ensamble automatizadas. La capacitación técnica debe ejecutarse forzosamente en piso bajo el método de <em>shadowing</em> (sombra operativa) y bajo la atenta mirada de un instructor de planta certificado para prevenir accidentes de trabajo graves.
            </p>

            <h3>2. Sector Salud y Laboratorios Clínicos</h3>
            <p>
              Médicos, enfermeras, técnicos de laboratorio e investigadores químicos operan bajo estrictas normas de bioseguridad, manejo de residuos peligrosos biológico-infecciosos (RPBI) e interacciones con pacientes. Su inducción al puesto exige recorridos de seguridad detallados, simulacros presenciales e inmersiones guiadas de campo.
            </p>

            <h3>3. Retail, Tiendas de Conveniencia y Hospitalidad</h3>
            <p>
              El personal operativo de cajas, atención al cliente en piso de venta y cocina en restaurantes de autoservicio asimila de mejor forma sus flujos de trabajo mediante la interacción cara a cara con sus supervisores, dinámicas de juego de rol (role-playing) en sitio y el contacto directo con la mercancía física.
            </p>

            <h2>Checklist de Integración Física en Sitio</h2>
            <p>
              Para erradicar la improvisación del primer día (como el temido "síndrome de la recepción vacía") y asegurar una experiencia impecable, RRHH debe coordinar el siguiente checklist técnico con administradores de las instalaciones:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Fase Operativa</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '55%' }}>Acciones Críticas en Oficina / Planta</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '20%' }}>Responsable</th>
                  </tr>
                </thead>
                <tbody>
                  {inOfficeChecklist.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '1rem', fontWeight: '600' }}>{row.fase}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{row.acciones}</td>
                      <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: 'bold' }}>{row.responsable}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>Seguridad Industrial y Cumplimiento Normativo en México</h2>
            <p>
              El onboarding presencial en el ámbito industrial de nuestro país posee una relevancia jurídica y civil sumamente rigurosa. De conformidad con las disposiciones federales de la <strong>Secretaría del Trabajo y Previsión Social (STPS)</strong> y las especificaciones obligatorias de la <strong>NOM-019-STPS-2011</strong> (Comisiones de Seguridad e Higiene), los patrones deben capacitar a los colaboradores recién incorporados de forma mandatoria en:
            </p>
            <ul>
              <li>
                <strong>Prevención de Riesgos de Trabajo:</strong> Identificación clara de las zonas de alto peligro en la planta física, señalizaciones de seguridad industrial vigentes, rutas de evacuación seguras y zonas de resguardo sísmico.
              </li>
              <li>
                <strong>Equipo de Protección Personal (EPP):</strong> Capacitación en el correcto uso, cuidado, almacenamiento y recambio de botas de seguridad con casquillo, casco protector, lentes de seguridad industrial, tapones auditivos y arneses de altura si la posición lo exige.
              </li>
              <li>
                <strong>Comisión Mixta de Seguridad e Higiene:</strong> Presentación formal de los miembros del comité de seguridad en sitio, canales de reporte preventivo de actos inseguros o condiciones insalubres en el puesto físico de trabajo.
              </li>
            </ul>
            <p>
              Documentar estas capacitaciones en sitio mediante las firmas de las actas de capacitación correspondientes proporciona a las empresas de manufactura, retail y salud un **blindaje legal y administrativo inestimable** ante posibles auditorías, visitas de inspección e incidentes de trabajo graves.
            </p>

            <p style={{ marginTop: '2rem' }}>
              En conclusión, diseñar y ejecutar un onboarding presencial altamente profesional e inmersivo en sitio no solo acelera radicalmente el aprendizaje de tareas físicas y el dominio del puesto, sino que además salvaguarda la vida y salud del colaborador, consolida las relaciones de equipo a largo plazo y garantiza el cabal cumplimiento de la normatividad laboral de México.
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
      <FAQSection faqs={faqs} schemaId="onboarding-presencial-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora otras Modalidades del Onboarding" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
