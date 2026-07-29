import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Onboarding Híbrido: Balance entre Integración Física y Digital',
  description: 'Descubre cómo diseñar un programa de onboarding híbrido de alto impacto. Combina la calidez presencial del primer día con la flexibilidad del autoaprendizaje en casa.',
  alternates: { canonical: 'https://guiaonboarding.com/modalidades/onboarding-hibrido/' },
  openGraph: { url: 'https://guiaonboarding.com/modalidades/onboarding-hibrido/' },
};

export default function OnboardingHibridoPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Modalidades de Onboarding', href: '/modalidades/' },
    { label: 'Onboarding Híbrido' },
  ];

  const hybridItinerary = [
    {
      dia: 'Día 1: Bienvenida Presencial (En Oficina)',
      foco: 'Conexión humana, pertenencia inicial y trámites de contratación.',
      actividades: 'Firma física del contrato; entrega de laptop por TI; almuerzo de bienvenida con el Buddy y el líder directo; recorrido de oficinas.',
      ubicacion: '🏢 Presencial (Oficinas)'
    },
    {
      dia: 'Día 2 al 4: Capacitación Teórica (En Casa)',
      foco: 'Autoaprendizaje interactivo de procesos, sistemas y cultura de la empresa.',
      actividades: 'Cursar módulos culturales en la plataforma LMS; configuración remota de claves con soporte telefónico de TI; sesiones virtuales de sombra (shadowing).',
      ubicacion: '🏠 Remoto (Home Office)'
    },
    {
      dia: 'Día 5: Cierre de Semana 1 (En Oficina)',
      foco: 'Alineación técnica presencial y resolución de dudas acumuladas.',
      actividades: 'Reunión presencial con el líder directo para evaluar avances; almuerzo informal de integración departamental; retroalimentación técnica.',
      ubicacion: '🏢 Presencial (Oficinas)'
    },
    {
      dia: 'Semana 2: Práctica Híbrida Equilibrada',
      foco: 'Inducción al puesto técnica con monitoreo autónomo y presencial.',
      actividades: '3 días en Home Office ejecutando tareas autónomas de complejidad media; 2 días en oficina para dinámicas colaborativas y soporte presencial.',
      ubicacion: '📊 Híbrido (3 días Casa / 2 días Oficina)'
    }
  ];

  const relatedLinks = [
    { label: 'Onboarding Remoto', href: '/modalidades/onboarding-remoto/', icon: '🌐' },
    { label: 'Onboarding Presencial', href: '/modalidades/onboarding-presencial/', icon: '🤝' },
    { label: 'Onboarding Digital', href: '/modalidades/onboarding-digital/', icon: '📱' },
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' }
  ];

  const faqs = [
    {
      q: '¿Por qué el onboarding híbrido es considerado el "Gold Standard"?',
      a: 'Porque combina de forma excepcional lo mejor de dos mundos: la calidez emocional, empatía y socialización del contacto cara a cara de la oficina (esencial el primer día) con la flexibilidad, autonomía de concentración y eficiencia tecnológica del autoaprendizaje digital desde casa.'
    },
    {
      q: '¿Cómo coordinar las agendas de la oficina y casa para no generar confusión?',
      a: 'Es indispensable definir y comunicar de forma clara y anticipada desde el pre-onboarding qué días exactos asistirá el colaborador a las oficinas y quién estará presente en el lugar físico de trabajo para recibirlo (el Buddy, el líder directo o RRHH). Improvisar la asistencia de oficina genera fricciones graves.'
    },
    {
      q: '¿Cómo aplica la NOM-037 en un esquema de onboarding híbrido?',
      a: 'Si las funciones de la posición híbrida exigen que el colaborador labore más del 40% de su tiempo mensual bajo Home Office, se considera teletrabajo formal bajo la LFT. Esto obliga a la empresa a realizar las mismas inspecciones ergonómicas y capacitaciones de seguridad en casa requeridas por la NOM-037.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Esquema Mixto</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Onboarding Híbrido: Lo Mejor de Dos Mundos</h1>
          <p>
            Diseña un proceso de bienvenida sumamente balanceado. Integra la calidez humana y socialización del contacto cara a cara en oficina con la flexibilidad del autoaprendizaje interactivo a distancia.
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
            
            <h2>La Consolidación del Onboarding Híbrido</h2>
            <p>
              El entorno corporativo de la República Mexicana ha encontrado un equilibrio ideal tras los cambios acelerados en los modelos de trabajo. Los esquemas 100% presenciales o 100% remotos han dado paso al <strong>esquema híbrido flexible</strong> como el modelo dominante y preferido en los corporativos de las principales metrópolis de nuestro país (CDMX, Monterrey y Guadalajara).
            </p>
            <p>
              En este contexto de trabajo mixto, el proceso de inducción de personal ha tenido que reinventarse de manera paralela. El <strong>onboarding híbrido</strong> representa la convergencia perfecta y el estándar de oro metodológico actual de Recursos Humanos. Este modelo permite erradicar las desventajas del aislamiento del trabajo a distancia (fomentando la socialización cara a cara) y, al mismo tiempo, erradica la ineficiencia de tiempo y la burocracia de los trámites tradicionales (fomentando la firma digital y el autoaprendizaje autónomo).
            </p>
            <p>
              Estructurar este proceso exige una minuciosa planeación operativa. Si el colaborador asiste en sus primeros días a una oficina vacía o si, por el contrario, se le abandona en casa sin soporte digital, el programa de onboarding fracasa de inmediato.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "El onboarding híbrido destaca por su versatilidad. Reserva la oficina física para actividades de alto impacto relacional y afectivo (socializar y conectar), y utiliza el hogar para las actividades de alta concentración técnica y autoaprendizaje digital."
            </blockquote>

            <h2>La Metodología del Split Week (Semana Dividida)</h2>
            <p>
              Para planificar y sistematizar esta etapa con éxito, los especialistas en gestión del talento estructuran el onboarding híbrido mediante la división estratégica de actividades físicas y digitales. A continuación se describe el desglose táctico recomendado:
            </p>

            <h3>1. El Primer Día: Socialización Emocional en Sitio</h3>
            <p>
              La mejor práctica consiste en arrancar el Día 1 de forma 100% presencial en las oficinas físicas corporativas. Este día debe enfocarse en la experiencia emocional y de marca. El colaborador firma su contrato individual de trabajo, el área de TI le entrega físicamente sus herramientas configuradas y su Buddy asignado lo acompaña en un recorrido de oficinas e instalaciones para concluir en un almuerzo de bienvenida grupal de integración. Esto genera una impronta de calidez humana sumamente difícil de replicar a la distancia.
            </p>

            <h3>2. Los Días Intermedios: Autoaprendizaje y Sistemas a Distancia</h3>
            <p>
              Los días dedicados a la lectura de políticas, reglamentos interiores de trabajo, cursos multimedia en la plataforma LMS y configuración inicial de claves de red corporativas se asignan de manera remota desde casa (Home Office). Esto permite al colaborador regular sus propios tiempos de estudio de forma tranquila, asimilar los conocimientos técnicos de forma estructurada a su ritmo y evitar el cansancio mental de los largos trayectos cotidianos de tráfico en la ciudad.
            </p>

            <h3>3. Fin de Semana: Cierre Técnico y Retroalimentación</h3>
            <p>
              El colaborador retorna un día a la oficina al término de su primera semana laboral. Este día presencial final de la semana 1 se enfoca en resolver dudas acumuladas, calibrar los primeros entregables técnicos junto a su supervisor inmediato y participar en actividades de socialización informal del departamento, consolidando las relaciones construidas a lo largo de la semana.
            </p>

            <h2>Itinerario Propuesto del Onboarding Híbrido</h2>
            <p>
              La planificación ordenada es la clave del éxito. A continuación, compartimos la hoja de ruta sugerida para las primeras dos semanas de integración de personal bajo un esquema mixto balanceado:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Día / Periodo</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Foco Primario</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '35%' }}>Actividades Críticas de Bienvenida</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '15%' }}>Ubicación</th>
                  </tr>
                </thead>
                <tbody>
                  {hybridItinerary.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '1rem', fontWeight: '600' }}>{row.dia}</td>
                      <td style={{ padding: '1rem' }}>{row.foco}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{row.actividades}</td>
                      <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: 'bold' }}>{row.ubicacion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>El Doble Reto Normativo en México: NOM-035 y NOM-037</h2>
            <p>
              Para las corporaciones mexicanas, el onboarding híbrido introduce un doble desafío en materia de cumplimiento legal y salud ocupacional ante la Secretaría del Trabajo y Previsión Social (STPS). Al operar bajo un modelo mixto, la organización debe garantizar entornos de trabajo favorables en ambas locaciones:
            </p>
            <ul>
              <li>
                <strong>Entorno Físico (NOM-035-STPS-2018):</strong> En la oficina física, el proceso de onboarding debe capacitar formalmente sobre los reglamentos internos, comités de ética, prevención de riesgos psicosociales y canales de denuncia, resguardando la salud emocional y la socialización en sitio (soporte social).
              </li>
              <li>
                <strong>Entorno Remoto (NOM-037-STPS-2023):</strong> Si la porción de tiempo laborada desde casa representa más del 40% mensual, la empresa está obligada por ley a capacitar técnicamente al colaborador sobre prevención de riesgos ergonómicos de Home Office, evaluar la seguridad física y eléctrica de su espacio de trabajo y registrar debidamente sus anexos de contrato de teletrabajo.
              </li>
            </ul>

            <p style={{ marginTop: '2rem' }}>
              En suma, un onboarding híbrido diseñado con rigurosidad dota a las áreas de Recursos Humanos de una versatilidad operativa excepcional, reduce la deserción voluntaria temprana, eleva los niveles de eNPS corporativos y asegura una blindada transición del nuevo talento hacia la autonomía y la alta productividad laboral.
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
      <FAQSection faqs={faqs} schemaId="onboarding-hibrido-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora otras Modalidades y Herramientas" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
