import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Inducción Corporativa: Bienvenida Cultural e Integración Organizacional',
  description: 'Descubre cómo diseñar un programa de inducción corporativa cultural altamente efectivo. Alinea al nuevo talento con la misión, visión, valores y políticas de la NOM-035.',
  alternates: { canonical: 'https://guiaonboarding.com/etapas/induccion-corporativa/' },
  openGraph: { url: 'https://guiaonboarding.com/etapas/induccion-corporativa/' },
};

export default function InduccionCorporativaPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Etapas del Onboarding', href: '/etapas/' },
    { label: 'Inducción Corporativa' },
  ];

  const agendaRows = [
    {
      dia: 'Día 1: Inmersión y Sentido de Pertenencia',
      actividades: [
        '9:00 AM - Bienvenida oficial y entrega del Kit de Bienvenida.',
        '10:30 AM - Charla histórica: De dónde venimos, quiénes somos y a dónde vamos.',
        '12:00 PM - Inmersión en la Visión, Misión y los Valores organizacionales.',
        '2:00 PM - Almuerzo de integración con el Buddy y el equipo inmediato.',
        '4:00 PM - Recorrido de instalaciones físicas o recorrido virtual.'
      ],
      responsable: 'Capital Humano / L&D'
    },
    {
      dia: 'Día 2: Normatividad y Entorno Organizacional',
      actividades: [
        '9:00 AM - Explicación de la estructura del Organigrama General de la empresa.',
        '10:30 AM - Políticas esenciales de la empresa y Reglamento Interior de Trabajo.',
        '12:00 PM - Sesión obligatoria NOM-035-STPS (Canales de denuncia, prevención del acoso).',
        '3:00 PM - Taller práctico de seguridad física y salud ocupacional.',
        '4:30 PM - Sesión de preguntas rápidas y retroalimentación del Día 2.'
      ],
      responsable: 'Capital Humano / Área Legal'
    },
    {
      dia: 'Día 3: Ecosistema Digital y Socialización',
      actividades: [
        '9:00 AM - Inducción tecnológica: Configuración de software base y contraseñas.',
        '10:30 AM - Portal del colaborador, accesos a nóminas, vacaciones y prestaciones.',
        '12:00 PM - Introducción a los canales oficiales de comunicación interna (Slack, Teams).',
        '2:00 PM - Primera sesión de trabajo formal con el Líder Directo.',
        '4:00 PM - Reunión informal (Coffee Break) de bienvenida con el departamento.'
      ],
      responsable: 'Sistemas / Líder Directo'
    }
  ];

  const relatedLinks = [
    { label: 'Inducción al Puesto', href: '/etapas/induccion-al-puesto/', icon: '⚙️' },
    { label: 'Buddy Program', href: '/etapas/buddy-program/', icon: '🤝' },
    { label: 'Onboarding Híbrido', href: '/modalidades/onboarding-hibrido/', icon: '🏢' },
    { label: 'Calculadora de ROI de Onboarding', href: '/herramientas/calculadora-roi-onboarding/', icon: '💸' }
  ];

  const faqs = [
    {
      q: '¿Cuál es la diferencia primordial entre inducción corporativa e inducción al puesto?',
      a: 'La inducción corporativa es de carácter general y cultural: abarca la historia, misión, valores, organigrama, reglamentos y políticas NOM-035 válidos para todos los colaboradores de la empresa. La inducción al puesto es técnica e individual: se enfoca en las funciones específicas, herramientas de software propias del rol y métricas de rendimiento (KPIs) de la posición.'
    },
    {
      q: '¿Cómo se alinea la inducción corporativa con las obligaciones de la NOM-035?',
      a: 'La NOM-035 exige promover un entorno organizacional favorable y prevenir la violencia laboral. La inducción corporativa es el foro idóneo para capacitar oficialmente al colaborador nuevo sobre el buzón de quejas, el código de ética, la política de prevención de riesgos psicosociales y los comités internos, documentando su firma y asistencia para fines de cumplimiento.'
    },
    {
      q: '¿Cómo podemos evitar que la inducción corporativa resulte aburrida para el nuevo ingreso?',
      a: 'Se recomienda migrar de las largas exposiciones de diapositivas estáticas a formatos participativos. Utilizar videos testimoniales de los directivos, microlearning gamificado con trivias sobre la empresa, dinámicas en equipo y un almuerzo patrocinado rompen la monotonía y elevan sustancialmente el compromiso inicial.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Etapa 2 del Onboarding</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Inducción Corporativa: La Inmersión Cultural</h1>
          <p>
            Construye el sentido de pertenencia desde el primer instante. Alinea al nuevo colaborador con la visión, el propósito estratégico, los valores éticos y el reglamento normativo de la organización.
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
            
            <h2>El Propósito de la Inducción Corporativa</h2>
            <p>
              Una vez superado el proceso de selección y la fase previa del pre-onboarding, llega el esperado "Día Uno". Es en este momento donde inicia formalmente la <strong>inducción corporativa</strong>, también denominada inducción cultural. Esta fase constituye el pilar sobre el cual se edificará la relación psicológica y emocional del colaborador con la empresa. Su propósito primordial no es enseñarle al empleado cómo hacer sus tareas diarias específicas, sino <strong>enseñarle a comprender quién es la organización</strong> en la que acaba de ingresar.
            </p>
            <p>
              En el contexto empresarial de México, donde la diversidad generacional en los equipos es amplia y la rotación voluntaria durante el primer mes es sumamente costosa, propiciar un "fit cultural" inmediato marca la diferencia entre la retención a largo plazo y una renuncia intempestiva. Un colaborador que comprende a cabalidad hacia dónde se dirige la empresa (visión), cuál es su razón de ser (misión) y bajo qué reglas de conducta opera (valores y códigos de ética), se integra con un mayor nivel de compromiso y claridad.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "La inducción corporativa es el puente de traducción cultural. Transforma a un candidato seleccionado en un miembro activo y alineado con la filosofía de negocio, protegiendo al mismo tiempo el clima organizacional."
            </blockquote>

            <h2>Los Componentes Esenciales de la Inducción Cultural</h2>
            <p>
              Para que una inducción de personal corporativa deje una huella positiva imborrable y sea metodológicamente robusta, debe contemplar obligatoriamente los siguientes componentes:
            </p>

            <h3>1. Mensaje de Bienvenida de la Alta Dirección</h3>
            <p>
              El liderazgo visible es fundamental. Escuchar al Director General (CEO) o a los directores de área dar la bienvenida al nuevo grupo de colaboradores —ya sea en persona, en una sesión en vivo o mediante un video corporativo de alta calidad— humaniza a la marca empleadora. Este mensaje debe centrarse en el propósito de la compañía: por qué hacen lo que hacen y de qué manera el esfuerzo de cada una de las personas en la sala contribuye a cambiar la vida de sus clientes y de la sociedad.
            </p>

            <h3>2. Historia, Misión y Visión Estratégica</h3>
            <p>
              Conocer los orígenes de la empresa, las anécdotas de los fundadores, las crisis superadas y los hitos más relevantes permite contextualizar la cultura actual. Posteriormente, es vital presentar de manera dinámica la visión a mediano y largo plazo. ¿Cuáles son los objetivos estratégicos para los próximos cinco años? Comprender el rumbo corporativo estimula el orgullo de pertenecer a una organización con dirección clara.
            </p>

            <h3>3. Valores Organizacionales y Código de Conducta</h3>
            <p>
              Los valores de la empresa no deben limitarse a ser simples palabras impresas en una pared. En la inducción corporativa, se deben traducir los valores en <strong>conductas concretas y esperadas</strong>. Por ejemplo, si uno de los valores es "Innovación constante", se debe explicar al colaborador cómo puede proponer nuevas ideas a la dirección y qué canales existen para fomentarla. El código de ética y de no discriminación se presenta formalmente en esta sección, asegurando la firma de conformidad por parte del ingresante.
            </p>

            <h3>4. Estructura General y Organigrama</h3>
            <p>
              Es vital mapear visualmente a la organización. Mostrar las diferentes direcciones, gerencias y departamentos ayuda al colaborador a entender el flujo del negocio: de dónde provienen las materias primas o la información, qué departamentos procesan las tareas y quiénes son sus clientes internos clave. Esto favorece la colaboración interdepartamental y agiliza las interacciones futuras.
            </p>

            <h2>Agenda Propuesta: Un Programa Excepcional de 3 Días</h2>
            <p>
              Uno de los errores más graves en la inducción es pretender saturar al colaborador con diapositivas de políticas y organigramas durante 8 horas seguidas en su primer día de trabajo. La sobrecarga cognitiva resultante produce fatiga mental y nula retención de información.
            </p>
            <p>
              A continuación, se detalla un esquema metodológico balanceado para una inducción corporativa distribuida a lo largo de <strong>tres días</strong>, estructurando el aprendizaje de manera gradual y altamente social:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', margin: '2.5rem 0' }}>
              {agendaRows.map((row, idx) => (
                <div key={idx} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '2rem', background: '#ffffff', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ marginTop: '0', color: 'var(--secondary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>{row.dia}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', fontWeight: 'bold' }}>Responsable Principal: {row.responsable}</p>
                  <ul style={{ margin: '1rem 0 0 0', paddingLeft: '1.25rem' }}>
                    {row.actividades.map((act, i) => (
                      <li key={i} style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>{act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <ExpertCallout variant="inline" />

            <h2>Gamificación: Innovación en la Bienvenida Cultural</h2>
            <p>
              Con el advenimiento de los colaboradores nativos digitales y las plantillas remotas, la inducción corporativa ha tenido que evolucionar sustancialmente. El uso de la <strong>gamificación</strong> (mecánicas de juego aplicadas en contextos de capacitación) ha demostrado elevar la retención de políticas y reglamentos en más de un 40%.
            </p>
            <p>
              A través de plataformas interactivas, los departamentos de Capital Humano pueden diseñar trivias rápidas sobre la historia de la compañía, competencias de preguntas entre los nuevos ingresos para memorizar la misión, o dinámicas digitales de resolución de casos ficticios basados en el código de conducta ética. Esto no solo hace el proceso sumamente entretenido, sino que fomenta una sana competencia e interacción entre personas de diversas áreas operativas de la compañía.
            </p>

            <h2>Blindaje Regulatorio: Cumplimiento de la NOM-035 y la LFT</h2>
            <p>
              En México, la inducción corporativa posee una relevancia jurídica y regulatoria sin precedentes. De conformidad con las disposiciones de la <strong>Secretaría del Trabajo y Previsión Social (STPS)</strong> y las especificaciones obligatorias de la <strong>NOM-035-STPS-2018</strong>, todos los centros de trabajo en el territorio nacional tienen el deber de difundir y capacitar formalmente a sus colaboradores sobre:
            </p>
            <ol>
              <li>La <strong>Política de Prevención de Riesgos Psicosociales</strong> adoptada por la organización.</li>
              <li>Las medidas de prevención de la violencia laboral y las conductas que no están permitidas bajo ninguna circunstancia.</li>
              <li>El funcionamiento exacto de los mecanismos para presentar quejas o denuncias internas en caso de acoso, hostigamiento laboral o malas prácticas en el entorno organizacional.</li>
            </ol>
            <p>
              La inducción corporativa es el foro óptimo para transmitir estas políticas oficiales y recabar la firma física o digital del colaborador que acredite que ha recibido la capacitación correspondiente. Disponer de estos expedientes debidamente firmados y con fecha de los primeros días de labores proporciona un <strong>blindaje legal invaluable</strong> ante inspecciones rutinarias de la STPS o disputas laborales.
            </p>

            <p style={{ marginTop: '2rem' }}>
              En conclusión, diseñar y ejecutar una inducción corporativa cultural de excelencia no solo reduce drásticamente los índices de rotación voluntaria durante el primer mes, sino que además acelera la sintonía del nuevo talento con la visión corporativa y consolida los cimientos de un entorno de trabajo favorable, respetuoso y legalmente blindado.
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
      <FAQSection faqs={faqs} schemaId="induccion-cultural-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Continúa con la Inducción Técnica y Soporte" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
