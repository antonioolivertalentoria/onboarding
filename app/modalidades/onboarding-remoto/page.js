import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Onboarding Remoto: Guía de Integración a Distancia de Personal',
  description: 'Aprende a estructurar un onboarding remoto exitoso. Descubre cómo coordinar el envío de equipos a domicilio, implementar un LMS interactivo y cumplir con la NOM-037.',
  alternates: { canonical: 'https://guiaonboarding.com/modalidades/onboarding-remoto/' },
  openGraph: { url: 'https://guiaonboarding.com/modalidades/onboarding-remoto/' },
};

export default function OnboardingRemotoPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Modalidades de Onboarding', href: '/modalidades/' },
    { label: 'Onboarding Remoto' },
  ];

  const techStackList = [
    { tool: 'Slack / MS Teams', category: 'Comunicación en vivo y asíncrona', purpose: 'Canales dedicados de bienvenida (#bienvenida), hilos casuales, check-ins diarios y contacto directo rápido.' },
    { tool: 'Plataformas LMS (e.g., Moodle, TalentLMS)', category: 'Capacitación y autoaprendizaje', purpose: 'Módulos interactivos autodirigidos, videos de inducción cultural y trivias gamificadas de control de lectura.' },
    { tool: 'DocuSign / HelloSign', category: 'Firma de contratos digitales', purpose: 'Formalización legal de contratos individuales de trabajo y anexos de teletrabajo de forma remota segura.' },
    { tool: 'Notion / Confluence', category: 'Base de conocimiento corporativo', purpose: 'Manuales de bienvenida digitales, glosario de términos corporativos, directorios de contacto de TI y FAQs.' }
  ];

  const relatedLinks = [
    { label: 'Onboarding Híbrido', href: '/modalidades/onboarding-hibrido/', icon: '🏢' },
    { label: 'Onboarding Digital', href: '/modalidades/onboarding-digital/', icon: '📱' },
    { label: 'Pre-Onboarding', href: '/etapas/pre-onboarding/', icon: '📬' },
    { label: 'Calculadora de ROI de Onboarding', href: '/herramientas/calculadora-roi-onboarding/', icon: '💸' }
  ];

  const faqs = [
    {
      q: '¿Cómo mitigar el aislamiento emocional del colaborador en el onboarding remoto?',
      a: 'Se debe incentivar el contacto social intencional. Esto incluye agendar breves reuniones casuales de café de 15 minutos vía videollamada que no tengan temática laboral, asignar un Buddy remoto que converse con él a diario y promover el uso interactivo de canales sociales en Slack o Teams.'
    },
    {
      q: '¿Cuándo se debe enviar el equipo de cómputo al domicilio del colaborador?',
      a: 'La mejor práctica operativa es que la computadora portátil llegue al domicilio del colaborador entre 2 y 3 días antes de su fecha oficial de ingreso. Esto brinda tiempo suficiente para solventar cualquier percance con la paquetería e incluso realizar un encendido previo de prueba con soporte telefónico de TI.'
    },
    {
      q: '¿Qué pagos de servicios debe asumir la empresa bajo el esquema de Onboarding Remoto en México?',
      a: 'De conformidad con las reformas de teletrabajo de la LFT y la NOM-037, la empresa está legalmente obligada a asumir proporcionalmente los costos derivados del consumo de electricidad e internet del colaborador, además de proporcionar herramientas de trabajo ergonómicas (silla, mouse, teclado, computadora).'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Modalidad Virtual</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Onboarding Remoto: Integración sin Fronteras</h1>
          <p>
            Vence la distancia física y diseña un proceso de inducción a distancia excepcional. Garantiza una sólida conexión cultural, autonomía operativa rápida y el cumplimiento cabal de la NOM-037 en México.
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
            
            <h2>El Desafío Estratégico del Onboarding Remoto</h2>
            <p>
              La adopción masiva del teletrabajo (Home Office) en la República Mexicana ha reconfigurado por completo el panorama de la atracción de talento. Para sectores de alta especialidad técnica, consultoría, desarrollo de software, marketing digital y servicios corporativos, contar con equipos distribuidos geográficamente en múltiples estados del país ya no es una excepción, sino una ventaja competitiva clave.
            </p>
            <p>
              Sin embargo, esta descentralización geográfica introduce una fricción organizativa severa durante los primeros meses del colaborador: la distancia física. Un colaborador remoto inicia su relación laboral desde el comedor de su casa, interactuando únicamente a través de una pantalla fría de computadora. 
            </p>
            <p>
              Sin un proceso estructurado de <strong>onboarding remoto</strong>, es sumamente fácil que el talento experimente aislamiento, confusión en sus funciones diarias y el temido <em>síndrome del impostor remoto</em> (la sensación persistente de no estar cumpliendo con las expectativas del puesto debido a la falta de retroalimentación inmediata). Las consecuencias son críticas: desvinculación emocional temprana y elevadas tasas de deserción voluntaria durante el periodo de prueba de 90 días.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "El onboarding remoto exitoso no radica en enviar un PDF y una videollamada de bienvenida; radica en la intencionalidad humana de conectar con la mente del colaborador a través de la distancia, construyendo puentes interactivos de soporte social y técnico."
            </blockquote>

            <h2>Los 4 Pilares Operativos de la Integración a Distancia</h2>
            <p>
              Para estructurar un plan de inducción remoto de alto rendimiento, los líderes de Capital Humano operan bajo cuatro pilares metodológicos:
            </p>

            <h3>1. Logística de TI y Envío a Domicilio Garantizado</h3>
            <p>
              La experiencia del colaborador inicia con la paquetería de TI. Se debe coordinar el envío seguro de su computadora, pantallas adicionales, accesorios y su kit físico de bienvenida de forma que arriben a su domicilio con <strong>mínimo 48 horas de antelación</strong> a su primer día oficial. Un percance con la paquetería que retrase la entrega del equipo rompe el profesionalismo de la organización y genera frustración operativa inmediata.
            </p>

            <h3>2. Ecosistema Tecnológico de Inducción (Tech Stack)</h3>
            <p>
              El onboarding remoto demanda el uso sincronizado de herramientas digitales de comunicación y aprendizaje. El colaborador debe contar con un mapa claro sobre qué canales utilizar para dudas informales (Slack o Teams), qué plataformas para cursar sus módulos de inducción cultural (LMS) y qué carpetas digitales de Notion o Confluence para consultar sus manuales operativos y glosarios de terminología corporativa.
            </p>

            <h3>3. El Rol del "Buddy" Virtual</h3>
            <p>
              El Buddy Program remoto es más indispensable que nunca. El Buddy virtual debe programar videollamadas casuales de 15 minutos dos o tres veces por semana para tomar un café a distancia. Esta figura informal ayuda a disipar las dudas que el colaborador suele callar frente a su supervisor directo y promueve las dinámicas interpersonales de confianza.
            </p>

            <h3>4. Claridad Operativa y Check-ins Frecuentes</h3>
            <p>
              A la distancia, la falta de comunicación se interpreta como desinterés. El supervisor inmediato debe programar breves reuniones de inicio de jornada (<em>daily standups</em>) de 10 minutos y sesiones formales de retroalimentación de fin de semana para revisar avances técnicos del puesto, objetivos iniciales y realizar los ajustes pedagógicos que correspondan de forma oportuna.
            </p>

            <h2>El Tech Stack Recomendado para el Onboarding Remoto</h2>
            <p>
              Estructurar un ecosistema tecnológico ordenado evita la sobrecarga cognitiva del colaborador al interactuar con múltiples softwares. A continuación compartimos las plataformas digitales que lideran el mercado corporativo:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Herramienta Base</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Categoría Operativa</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '50%' }}>Propósito en la Inducción</th>
                  </tr>
                </thead>
                <tbody>
                  {techStackList.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '1rem', fontWeight: '600' }}>{row.tool}</td>
                      <td style={{ padding: '1rem' }}>{row.category}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{row.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>Cumplimiento Legal y Obligatoriedad ante la NOM-037 en México</h2>
            <p>
              Diseñar un onboarding remoto en México no es únicamente una decisión de agilidad operativa; es un asunto que exige la máxima alineación al marco regulatorio federal. En junio de 2023, la Secretaría del Trabajo y Previsión Social publicó la <strong>Norma Oficial Mexicana NOM-037-STPS-2023</strong>, la cual regula las condiciones de seguridad y salud en el teletrabajo.
            </p>
            <p>
              Bajo la vigencia de la NOM-037 y la reforma al <strong>Artículo 311 de la Ley Federal del Trabajo</strong>, la organización tiene el deber legal de incorporar los siguientes elementos de forma mandatoria durante el onboarding del colaborador bajo esquema Home Office:
            </p>
            <ul>
              <li>
                <strong>Capacitación en Riesgos Psicosociales y Ergonómicos:</strong> El colaborador debe tomar de forma obligatoria durante su primera semana un módulo digital de formación relativo a las posturas ergonómicas recomendadas, pausas activas laborales y prevención del estrés en el hogar.
              </li>
              <li>
                <strong>Lista de Verificación de Seguridad en Casa:</strong> El ingresante debe firmar y validar formalmente que el lugar físico asignado en su domicilio particular cuenta con la iluminación adecuada, ventilación propicia, niveles tolerables de ruido y conectividad segura.
              </li>
              <li>
                <strong>Compensación Proporcional de Servicios:</strong> RRHH debe detallar e integrar al contrato individual de trabajo las cláusulas y montos económicos correspondientes al pago proporcional de los servicios de electricidad y conectividad de internet del domicilio del teletrabajador.
              </li>
            </ul>

            <p style={{ marginTop: '2rem' }}>
              En suma, un onboarding remoto riguroso y humanizado dota a las áreas de Capital Humano de una estructura de bienvenida ágil, reduce a la mitad el tiempo para alcanzar la productividad técnica autónoma y protege cabalmente la seguridad física y jurídica de la organización en México.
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
      <FAQSection faqs={faqs} schemaId="onboarding-remoto-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora otras Modalidades y Recursos" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
