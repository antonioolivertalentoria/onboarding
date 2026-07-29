import MadurezClient from './MadurezClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Evaluador de Madurez de Onboarding — Test de RRHH Gratis',
  description: 'Mide gratis el nivel de madurez estratégica del proceso de inducción y onboarding de tu empresa con este test dinámico e interactivo de 5 preguntas.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/evaluador-madurez-onboarding/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/evaluador-madurez-onboarding/' },
};

export default function EvaluadorMadurezPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Evaluador de Madurez de Onboarding' },
  ];

  const relatedLinks = [
    { label: 'Diagnóstico de Experiencia de Empleado (EX)', href: '/herramientas/diagnostico-experiencia-empleado/', icon: '🔍' },
    { label: 'Calculadora de ROI de Onboarding', href: '/herramientas/calculadora-roi-onboarding/', icon: '💸' },
    { label: 'Selector de Buddy Ideal', href: '/herramientas/selector-buddy-ideal/', icon: '🤝' },
  ];

  const faqs = [
    {
      q: '¿Qué mide exactamente este evaluador de madurez?',
      a: 'Este evaluador analiza cinco dimensiones críticas basadas en la metodología de Talentoría: 1) Logística de pre-onboarding, 2) Calidad de la experiencia del primer día, 3) Formalización del Buddy Program (mentoría), 4) Estructura de capacitación técnica al puesto y 5) Canales de medición de clima y retroalimentación inicial.',
    },
    {
      q: '¿Por qué mi empresa se encuentra en un nivel Inicial o Estructurado Básico?',
      a: 'La gran mayoría de las organizaciones en México operan en los niveles 1 o 2. Esto ocurre porque tradicionalmente la inducción es vista como un trámite puramente administrativo y legal (firmar contratos, dar de alta en IMSS) y no como un proceso estratégico a mediano plazo que involucre el bienestar psicológico, la integración social y el desarrollo de habilidades del trabajador.',
    },
    {
      q: '¿Cómo puedo escalar al siguiente nivel de madurez?',
      a: 'Para avanzar, debes estructurar formalmente las actividades por escrito, digitalizar la información en manuales interactivos de fácil acceso y capacitar formalmente a tu personal directivo y mentores (Buddies). El equipo consultor de Talentoría cuenta con programas probados para llevar tu onboarding del nivel actual a un estándar de Clase Mundial de manera ágil.',
    },
  ];

  return (
    <>
      <section className="section-alt" style={{ padding: '2rem 0' }}>
        <div className="container">
          <Breadcrumbs items={breadcrumbsItems} />
        </div>
      </section>

      <section className="section bg-white" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="hero-badge">Diagnóstico Estratégico</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Evaluador de Madurez del Onboarding de Personal
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              ¿Qué tan profesional y estratégico es tu proceso de bienvenida? Responde este test interactivo de 5 preguntas claves para obtener un nivel de madurez inmediato y un plan de acción para optimizar tus resultados.
            </p>
          </div>

          {/* RENDER THE CLIENT assessment */}
          <MadurezClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              Comprendiendo los Niveles de Madurez en la Integración del Talento
            </h2>
            <p>
              En la disciplina contemporánea de los Recursos Humanos, el concepto de <strong>madurez de procesos</strong> se refiere al nivel de predictibilidad, control, mejora continua y alineación estratégica que tiene una actividad dentro de la organización. Diseñado originalmente para la ingeniería de software (marcos CMMI), este enfoque se ha adaptado con enorme éxito a la gestión del capital humano.
            </p>
            <p>
              Evaluar la madurez de tu programa de onboarding te permite salir de la subjetividad ("yo creo que damos una buena bienvenida") y avanzar hacia un diagnóstico objetivo y medible. Muchas organizaciones en México se sorprenden al descubrir que, a pesar de gastar miles de pesos en kits de bienvenida (libretas, tazas, playeras), sus procesos se encuentran en un nivel muy bajo de madurez debido a la falta de consistencia operativa y ausencia de soporte social estructurado.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Los Cuatro Niveles del Ciclo de Madurez del Onboarding</h3>
            <p>
              A partir de la experiencia metodológica de <strong>Talentoría</strong> en el mercado corporativo mexicano, se definen cuatro estadios muy claros en el diseño y ejecución del onboarding:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Nivel 1: Inicial / Improvisado (Reactivo)</h4>
            <p>
              En este primer nivel, no existe un proceso estándar. La bienvenida de un colaborador depende exclusivamente de la buena voluntad, el tiempo disponible y el humor de su supervisor inmediato. Es común que el nuevo ingreso pase sus primeros días desocupado, sin hardware configurado o sin accesos a los sistemas clave. 
            </p>
            <p>
              <strong>Consecuencias:</strong> Alta ansiedad y desorientación del colaborador, pérdida acelerada de productividad inicial, tasa de rotación temprana sumamente elevada (fuga de capital) y un nulo cumplimiento de las condiciones de bienestar exigidas por la NOM-035 de la STPS.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Nivel 2: Estructurado Básico (Cumplimiento Administrativo)</h4>
            <p>
              La empresa cuenta con listas de control genéricas y políticas por escrito de lo que se debe hacer. Sin embargo, el enfoque es casi 100% administrativo: firma de contratos, entrega del reglamento interior de trabajo, alta ante el Seguro Social, y asignación física del equipo informático. 
            </p>
            <p>
              <strong>Consecuencias:</strong> Aunque la parte legal está cubierta y la logística ya no es un caos, el colaborador experimenta una bienvenida fría y distante. Falta una inmersión profunda en la cultura corporativa y, sobre todo, no existen canales de soporte social y acompañamiento humano, lo que mantiene viva la deserción voluntaria durante el periodo de prueba.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Nivel 3: Optimizado y Metodológico (Centrado en las Personas)</h4>
            <p>
              El onboarding es visto como un viaje continuo centrado en la experiencia del colaborador. Existe una clara división de responsabilidades entre el equipo de atracción de talento, TI, y el líder directo. Se implementa formalmente un <strong>Buddy Program</strong> para brindar soporte informal, y la inducción técnica se encuentra estructurada mediante roadmaps claros de capacitación técnica para cada área.
            </p>
            <p>
              <strong>Consecuencias:</strong> Curva de aprendizaje significativamente corta, alto orgullo de pertenencia desde las primeras semanas, excelente clima laboral y una importante reducción en los costos de rotación. Hay un cumplimiento robusto de la NOM-035 en materia de soporte social.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Nivel 4: Estratégico y de Clase Mundial (Pilar Competitivo)</h4>
            <p>
              El onboarding se integra directamente con los objetivos de negocio y la retención estratégica de talento a largo plazo. Todo el proceso está digitalizado mediante plataformas LMS amigables y encuestas de pulso automatizadas. Los datos de satisfacción se evalúan en tiempo real y se correlacionan con la permanencia del talento y el retorno de inversión (ROI) financiero del programa. La marca empleadora (employer branding) es tan fuerte que el proceso de bienvenida actúa como un imán comercial para atraer a los mejores candidatos del mercado.
            </p>

            <h3 style={{ marginTop: '2rem' }}>La NOM-035: De la Estructura al Cumplimiento de Entornos Favorables</h3>
            <p>
              Las empresas en México no pueden ignorar el marco regulatorio. El cumplimiento de la <strong>NOM-035-STPS-2018</strong> requiere obligatoriamente que los patrones definan con claridad las funciones de cada puesto y fomenten el apoyo social en el trabajo.
            </p>
            <p>
              Un programa de onboarding que alcanza los niveles 3 o 4 de madurez responde perfectamente a estas exigencias legales. Al estructurar las tareas del puesto y proporcionar retroalimentación continua durante los primeros 90 días, la organización previene de raíz factores de riesgo psicosocial como la sobrecarga de trabajo y la ambigüedad de rol, protegiendo tanto a sus colaboradores como a sus finanzas.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Eleva la Madurez de tu Onboarding de la Mano de Talentoría</h3>
            <p>
              Realizar un autodiagnóstico es el primer paso indispensable. El segundo es la acción formal. Si los resultados de tu evaluador indican que tu empresa opera en niveles iniciales o básicos, el equipo de consultores especializados de <strong>Talentoría</strong> es tu mejor aliado estratégico para diseñar e implementar la transformación:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Reingeniería de Procesos:</strong> Diseñamos el flujo de onboarding ideal ajustado a la infraestructura operativa y tecnológica de tu organización.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Capacitación Especializada:</strong> Talleres formativos y metodológicos para directores, gerentes y coordinadores de área sobre cómo liderar bienvenidas altamente efectivas y alineadas a KPIs de productividad.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Buddy Program Certificado:</strong> Estructuración integral del programa de mentores, incluyendo la selección, capacitación, manuales y dinámicas de seguimiento.</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Recursos Metodológicos de RR.HH. Recomendados" />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection faqs={faqs} />

      {/* CONTACT FORM */}
      <section className="section bg-white" id="contacto">
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="hero-badge">Diseño Organizacional</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Quieres que te ayudemos a diseñar un Onboarding de Clase Mundial?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Transforma tu inducción burocrática y fría en una experiencia memorable y altamente productiva.
              </p>
              <p>
                Completa el formulario en el lateral. Un consultor senior de <strong>Talentoría</strong> con amplia trayectoria en rediseño de procesos organizacionales en México agendará una sesión de mentoría sin costo para analizar a fondo tus resultados del evaluador y estructurar soluciones viables.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
