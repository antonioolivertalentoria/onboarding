import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Employer Branding y Onboarding de Alto Nivel | Talentoría',
  description: 'Descubre cómo diseñar una experiencia de bienvenida premium para fortalecer tu marca empleadora en México. Convierte a tus nuevos ingresos en embajadores.',
  alternates: { canonical: 'https://guiaonboarding.com/objetivos/employer-branding/' },
  openGraph: { url: 'https://guiaonboarding.com/objetivos/employer-branding/' },
};

export default function EmployerBranding() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Objetivos', href: '/objetivos/' },
    { label: 'Employer Branding' }
  ];

  const faqs = [
    {
      q: '¿Cómo influye el primer día de trabajo en la reputación externa de la empresa?',
      a: 'El primer día de trabajo genera un fuerte impacto emocional. Si el colaborador vive una experiencia desorganizada o fría, compartirá sus comentarios negativos con colegas del sector o en portales de reputación laboral. Si vive una experiencia premium estructurada, se convertirá de inmediato en un promotor activo de la marca en LinkedIn y redes.'
    },
    {
      q: '¿Qué elementos componen un Kit de Bienvenida (Welcome Kit) de alto impacto?',
      a: 'Debe ir alineado a la identidad corporativa y ser de utilidad cotidiana: libreta de pastas duras premium, termo de alta retención térmica con el logo, playera de tela de excelente calidad, credencial elegante, y una carta de bienvenida redactada por la Dirección General con alto sentido humano.'
    },
    {
      q: '¿Cómo se mide el éxito de la experiencia de bienvenida o Candidate Experience?',
      a: 'Se mide a través de la encuesta Net Promoter Score (NPS) de Onboarding, aplicada al día 15 y 30. Esta breve encuesta digital evalúa la satisfacción con el pre-onboarding, la claridad del entrenamiento técnico inicial y la calidez del Buddy Program asignado.'
    },
    {
      q: '¿De qué manera la NOM-035-STPS-2018 impulsa de forma regulatoria la marca empleadora?',
      a: 'La NOM-035 obliga a promover un entorno organizacional favorable que fomente el sentido de pertenencia y elimine la violencia laboral. Al instrumentar un onboarding estructurado que cuide la salud mental ocupacional, la empresa se certifica legalmente ante la STPS y proyecta una imagen externa ética, de gran empatía y sumamente atractiva para captar el mejor talento de México.'
    }
  ];

  const relatedLinks = [
    { label: 'Reducir la Rotación de Personal', href: '/objetivos/reducir-rotacion/', icon: '🎯' },
    { label: 'Acelerar Productividad Inicial', href: '/objetivos/acelerar-productividad/', icon: '⚡' },
    { label: 'Cultura Organizacional e Integración', href: '/objetivos/cultura-organizacional/', icon: '🤝' },
    { label: 'Onboarding en Sector Tecnología', href: '/industrias/tecnologia/', icon: '💻' }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">🌟 Fortalecimiento de Marca Empleadora</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>
            Employer Branding en el Onboarding: Embajadores de Marca
          </h1>
          <p>
            Diseña experiencias de bienvenida memorables e interactivas, materializa tu propuesta de valor al empleado desde el primer día y fideliza el talento en el mercado competitivo de México.
          </p>
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </section>

      {/* CORE DEEP CONTENT */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            
            <h2 style={{ color: 'var(--primary)', textAlign: 'left', marginTop: '0' }}>
              El Onboarding como Primer Gran Touchpoint de la Marca Empleadora
            </h2>
            <p>
              En el competitivo y globalizado mercado de talento en México, las corporaciones líderes dedican ingentes recursos y esfuerzos metodológicos a consolidar su reputación externa. Se invierte de forma prioritaria en agencias de reclutamiento (headhunters), sofisticadas campañas de marketing digital para captación de candidatos, y en la postulación a prestigiosas certificaciones de clima laboral como "Great Place to Work" o la certificación oficial en equidad de género. Sin embargo, existe una costosa inconsistencia táctica: muchas empresas ofrecen una <strong>experiencia del candidato</strong> (<em>candidate experience</em>) impecable y seductora durante el proceso de selección, la cual se desmorona de forma estrepitosa el primer día de labores de la persona seleccionada.
            </p>
            <p>
              Esta desconexión entre la expectativa generada por el área de reclutamiento y la fría realidad administrativa de los primeros días es lo que en la consultoría estratégica de Capital Humano denominamos la primera gran grieta del <strong>employer branding en onboarding</strong>. 
            </p>
            <p>
              El primer día laboral es el momento de mayor vulnerabilidad y expectativa psicológica para el colaborador. Recibirlo en un entorno desorganizado, caótico, sin hardware listo, sin un espacio físico asignado y con líderes ausentes destruye la confianza de inmediato, generando el denominado "arrepentimiento del comprador" (buyer\'s remorse) e impulsando al talento a reactivar su búsqueda de empleo. Por el contrario, diseñar una <strong>experiencia de bienvenida premium</strong> estructurada, cálida y de alto impacto visual materializa la <strong>propuesta de valor al empleado</strong> (EVP - <em>Employee Value Proposition</em>) de forma contundente desde el primer minuto.
            </p>

            <h3 style={{ marginTop: '2.5rem' }}>De la Candidate Experience a la Employee Experience de entrada</h3>
            <p>
              El éxito de la gestión humana moderna se cimienta en concebir el viaje del colaborador como un flujo continuo y coherente (<em>Employee Journey</em>). La inducción de personal representa el puente definitivo de este viaje. Cuando una empresa profesionaliza este puente, el nuevo ingreso no solo asimila sus funciones técnicas con mayor rapidez operativa; experimenta una profunda transformación psicológica que lo convierte de inmediato en un <strong>embajador de marca corporativa</strong> leal e inspirado.
            </p>
            <p>
              Este orgullo de pertenecer se traduce inmediatamente en un potente loop de atracción externa de talento de nicho. Es cada vez más común presenciar en <strong>redes sociales y LinkedIn en onboarding</strong> la publicación viral de posts de orgullo redactados de forma voluntaria por colaboradores de nuevo ingreso, quienes comparten fotografías de sus refinados kits de bienvenida de la marca y elogian la calidez y el orden organizacional del corporativo. Este impacto publicitario orgánico tiene un valor de atracción incalculable y solo se logra con un proceso diseñado con los más altos estándares de psicología laboral y andragogía corporativa, liderados en México por la firma experta <a href="https://talentoria.com/onboarding/" target="_blank" rel="noopener noreferrer"><strong>Talentoría</strong></a>.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left' }}>
              Metodología del Onboarding de Marca Empleadora: Roadmap de 90 Días
            </h2>
            <p>
              Para estructurar de manera óptima un plan de bienvenida interactivo que eleve la marca empleadora, proponemos la implementación de una metodología por fases secuenciales:
            </p>

            <div style={{ margin: '2rem 0' }}>
              <h3 style={{ color: 'var(--secondary)' }}>Fase 1: Pre-Onboarding Digital de Alto Diseño y Cercanía (Días -5 al 0)</h3>
              <p>
                La marca empleadora debe brillar antes del primer día laboral del colaborador:
              </p>
              <ul style={{ margin: '1rem 0 1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><strong>Proceso de pre-onboarding digital:</strong> Habilitar un portal interactivo corporativo con un diseño web premium responsivo, donde el colaborador pueda cargar de forma ágil su documentación y consultar infografías interactivas sobre el código de vestimenta, horarios de llegada, y estacionamientos.</li>
                <li><strong>El video de bienvenida de los líderes:</strong> Envío de un video interactivo del Director General o del equipo directo saludando al nuevo ingreso y expresando la alegría de contar con su talento.</li>
                <li><strong>Logística anticipada sin fricciones:</strong> Asegurar que todas las claves del comedor corporativo, credenciales de accesos físicos e interfaces estén aprobadas y listas de manera coordinada.</li>
              </ul>
            </div>

            <div style={{ margin: '2rem 0' }}>
              <h3 style={{ color: 'var(--secondary)' }}>Fase 2: El Primer Día Memorable y el Factor WOW (Día 1)</h3>
              <p>
                El primer día laboral del colaborador debe ser una experiencia emotiva y libre de burocracia excesiva:
              </p>
              <p>
                El nuevo ingreso es recibido por su equipo directo en un escritorio limpio y listo con sus herramientas tecnológicas y el **kit de bienvenida premium**. Se imparte una sesión de inducción interactiva enfocada en la historia fundacional, los hitos fundacionales y el propósito social y ético del negocio, culminando con el primer almuerzo de cuadrilla coordinado formalmente para sentar bases sólidas de socialización organizativa.
              </p>
            </div>

            <ExpertCallout variant="inline" />

            <div style={{ margin: '2rem 0' }}>
              <h3 style={{ color: 'var(--secondary)' }}>Fase 3: Integración Social Ágil y Buddy Program de Marca (Semanas 2 a 4)</h3>
              <p>
                Durante las primeras cuatro semanas, el foco es la inmersión en la cultura organizativa y la asimilación del clima laboral mediante mentoría formal de pares:
              </p>
              <p>
                La asignación del **Buddy Program** (mentor de pares informal) satisface la necesidad de apoyo social empático. El Buddy acompaña al nuevo ingreso, le enseña las dinámicas informales del corporativo y disipa dudas que no se le consultarían a un mánager directo, promoviendo una sólida seguridad psicológica.
              </p>
            </div>

            <div style={{ margin: '2rem 0' }}>
              <h3 style={{ color: 'var(--secondary)' }}>Fase 4: Consolidación, Ritos de Paso y Medición de NPS (Mes 2 y 3)</h3>
              <p>
                El cierre del onboarding cultural y de marca empleadora exige la evaluación del proceso y la retroalimentación de la satisfacción interna del colaborador:
              </p>
              <p>
                Recursos Humanos echa mano de **métricas de reputación** y de encuestas rápidas de clima laboral y NPS de Onboarding a los 30, 60 y 90 días del periodo de prueba. A través de checkpoints bidireccionales structured, se mide el nivel de adaptabilidad y asimilación técnica del colaborador. Superado el periodo de prueba de forma exitosa, se celebra una ceremonia informal de rito de paso, reconociendo al colaborador como embajador de marca de la organización.
              </p>
            </div>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left' }}>
              El Kit de Bienvenida Premium: Swag con Identidad y Alta Recordación de Marca
            </h2>
            <p>
              La entrega de un Welcome Kit o Swag Box corporativo al nuevo colaborador no debe ser concebida como un gasto decorativo superfluo; es una poderosa herramienta física de comunicación identitaria que estimula la recordación y el orgullo de pertenecer desde el primer instante.
            </p>
            <p>
              Un kit de bienvenida de alto impacto debe componerse de elementos utilitarios de excelente calidad que el colaborador use con agrado diariamente en su oficina, planta o teletrabajo doméstico: libretas de pastas duras y diseño vanguardista, termos de alta retención térmica con el logotipo de la marca grabado, playeras con telas de fibras de algodón de alta costura, y un estuche tecnológico con adaptadores de corriente y memorias cifradas. El detalle más relevante y humano que corona el kit es una carta de bienvenida personalizada redactada de puño y letra de la Dirección General. Este refinamiento metodológico y material de la bienvenida impacta de forma profunda en la motivación inicial del talento e incentiva de manera natural las publicaciones virales de orgullo organizativo en LinkedIn.
            </p>

            <blockquote style={{
              margin: '2.5rem 0',
              padding: '1.5rem 2rem',
              borderLeft: '4px solid var(--accent)',
              background: 'var(--bg-soft)',
              fontStyle: 'italic',
              borderRadius: '0 var(--radius-md) var(--radius-md) 0'
            }}>
              "Un Welcome Kit de alto diseño y calidad no solo genera orgullo identitario en el nuevo colaborador; es el principal motor de loop publicitario orgánico en LinkedIn, atrayendo talento de nicho a tu organización sin gastar en agencias."
            </blockquote>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left' }}>
              Cumplimiento de la NOM-035-STPS-2018 y un Entorno Laboral Favorable de Alta Atracción
            </h2>
            <p>
              En la República Mexicana, la Secretaría del Trabajo y Previsión Social (STPS) mantiene una vigilancia estricta en torno al cumplimiento de la <strong>NOM-035-STPS-2018</strong>, orientada a identificar y prevenir factores de riesgo psicosocial en los centros de trabajo. Esta norma obliga formalmente a los patrones a promover un entorno organizacional favorable, caracterizado por el sentido de pertenencia de los trabajadores a la empresa, la claridad sobre la distribución de las funciones laborales, y la erradicación de prácticas de violencia laboral o acoso.
            </p>
            <p>
              Un onboarding de personal desorganizado y confuso atenta contra este mandato federal de manera directa al inducir elevados niveles de incertidumbre y estrés psicosocial en el colaborador. Al estructurar un plan de integración de personal que priorice la bienvenida cálida, el acompañamiento informal del Buddy Program, y difunda los canales de denuncia de acoso y los programas institucionales de bienestar psicológico, tu empresa estará cumpliendo legalmente con la STPS y edificando un clima de trabajo positivo propicio para la retención y la alta productividad.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left' }}>
              Eleva tu Employer Branding y Diseña Experiencias Premium con Talentoría
            </h2>
            <p>
              Diseñar e instrumentar de manera interna un programa de onboarding enfocado en la inmersión de marca empleadora profunda y la socialización organizativa ágil demanda una combinación única de psicología del trabajo, pedagogía andragógica y experiencia práctica en el mercado laboral mexicano.
            </p>
            <p>
              El equipo consultor de <strong>Talentoría</strong> es el socio estratégico ideal para acompañar a tu empresa en este camino de transformación humana. Mediante un diagnóstico exhaustivo de tus procesos actuales, el diseño de manuales interactivos de bienvenida de alta recordación y la capacitación especializada de tus mentores internos bajo el Buddy Program, Talentoría profesionaliza tu capital humano. De esta manera, tu organización consolidará una cultura de excelencia, seguridad y alta lealtad, impulsando la productividad sostenida en todo el país.
            </p>

          </div>
        </div>
      </section>

      {/* EXPERT CALLOUT BANNER */}
      <section className="section section-alt" style={{ padding: '4rem 0' }}>
        <div className="container">
          <ExpertCallout variant="banner" />
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection faqs={faqs} schemaId="employer-branding-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white" style={{ padding: '4rem 0', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <RelatedLinks title="Estrategias y Objetivos de Negocio" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
