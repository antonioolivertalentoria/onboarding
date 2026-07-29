import ExClient from './ExClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Diagnóstico de Experiencia de Empleado (EX) — Test de Onboarding',
  description: 'Evalúa gratis la calidad de la Experiencia del Empleado (EX) durante el ciclo de integración en tu organización con nuestra app interactiva de diagnóstico.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/diagnostico-experiencia-empleado/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/diagnostico-experiencia-empleado/' },
};

export default function DiagnosticoExPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Diagnóstico de Experiencia de Empleado' },
  ];

  const relatedLinks = [
    { label: 'Evaluador de Madurez de Onboarding', href: '/herramientas/evaluador-madurez-onboarding/', icon: '🎯' },
    { label: 'Calculadora de ROI de Onboarding', href: '/herramientas/calculadora-roi-onboarding/', icon: '💸' },
    { label: 'Test de Clima de Bienvenida', href: '/herramientas/test-clima-bienvenida/', icon: '🧠' },
  ];

  const faqs = [
    {
      q: '¿Qué es exactamente la Experiencia del Empleado (EX)?',
      a: 'La Experiencia del Empleado (Employee Experience o EX) representa la suma total de todas las percepciones, interacciones y vivencias que un colaborador tiene con la organización a lo largo de su ciclo laboral. En la inducción, la EX abarca desde la primera llamada del reclutador, la firma de contrato, el primer día oficial y los primeros 90 días de periodo de prueba.',
    },
    {
      q: '¿Qué diferencia hay entre satisfacción laboral y Experiencia del Empleado (EX)?',
      a: 'La satisfacción laboral evalúa un estado puntual (por ejemplo, si el empleado está contento con su sueldo o su oficina en un momento determinado). La EX es un enfoque de diseño mucho más profundo e integral que evalúa el Journey completo del colaborador de manera empática y continua, asegurando interacciones fluidas, transparentes y libres de fricciones burocráticas.',
    },
    {
      q: '¿Cómo influye la EX en el cumplimiento de la NOM-035 de la STPS?',
      a: 'La NOM-035 evalúa los factores de riesgo psicosocial en los centros de trabajo. Diseñar una EX de primer nivel previene directamente el estrés laboral al garantizar la claridad de roles (el colaborador sabe qué hacer), proporcionar soporte social (Buddy Program) y asegurar que el nuevo ingreso cuente con líderes capacitados en bienestar.',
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
            <span className="hero-badge">Experiencia de Colaborador (EX)</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Diagnóstico de la Experiencia del Empleado (EX)
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Mide la calidad y solidez del Journey de integración de tu organización. Valora las 6 fases críticas del ciclo inicial y obtén al instante una calificación integral (EX Index) y un plan de acción para detener la rotación de talento.
            </p>
          </div>

          {/* RENDER THE CLIENT EX TOOL */}
          <ExClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              La Experiencia del Empleado (EX) en la Inducción: Diseñar para la Retención
            </h2>
            <p>
              En el dinámico panorama de la gestión del capital humano, el término <strong>Employee Experience (EX)</strong> o Experiencia del Empleado ha tomado el centro del escenario en las organizaciones líderes a nivel global. A diferencia de las evaluaciones tradicionales que miden la satisfacción del trabajador de forma aislada, la EX se fundamenta en metodologías de diseño y antropología laboral que mapean de manera empática el Journey o viaje del colaborador.
            </p>
            <p>
              El periodo de onboarding o inducción representa la etapa de mayor vulnerabilidad y sensibilidad dentro de todo el Journey laboral. Los primeros 90 días en la empresa actúan como el crisol en el cual el nuevo colaborador forjará sus juicios y opiniones duraderas sobre la organización, consolidando o destruyendo su orgullo de pertenencia. 
            </p>
            <p>
              Diseñar una EX premium de bienvenida libre de fricciones operativas y con un profundo sentido de pertenencia humana es la estrategia más efectiva y de mayor retorno económico para neutralizar la costosa rotación silenciosa voluntaria y acelerar la productividad inicial del personal.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Las 6 Fases Críticas del Journey del Nuevo Ingreso</h3>
            <p>
              A partir de la experiencia metodológica de la firma consultora de onboarding <strong>Talentoría</strong> en México, la experiencia del colaborador en su ingreso se compone de seis momentos decisivos:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>1. Selección y Candidato (La Promesa Inicial)</h4>
            <p>
              La EX no inicia el primer día oficial; comienza en la primera llamada del reclutador. Un proceso de selección ágil, transparente, donde las entrevistas se realicen con respeto y profesionalidad y se proporcione retroalimentación clara, define el estándar de confianza. La oferta económica final debe alinearse con precisión a lo conversado, evitando desilusiones burocráticas de último momento.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>2. Logística de Pre-Onboarding (La Preparación Técnica)</h4>
            <p>
              Comprende los días previos al primer día de trabajo. La empresa debe mantener una comunicación proactiva y cercana, confirmando la logística y entrega del equipo de cómputo en el domicilio del colaborador (Home Office) o asegurando la limpieza y habilitación de su escritorio en oficina (presencial). Esto erradica la ansiedad y genera una sensación de orden institucional.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>3. Recepción del Primer Día (El Recibimiento Humano)</h4>
            <p>
              El Día 1 tiene un impacto emocional imborrable. El colaborador debe ser esperado formalmente en la recepción o en la videollamada de bienvenida. Se debe entregar el kit de bienvenida de la marca de alta calidad y realizar un recorrido guiado. La asignación formal del <strong>Buddy</strong> (compañero guía) garantiza que el nuevo ingreso cuente con un mentor social de confianza desde su primer minuto.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>4. Claridad y Expectativas de Rol (La Alineación Técnica)</h4>
            <p>
              Durante la primera semana, el supervisor directo debe dedicar tiempo exclusivo a conversar detalladamente con el colaborador, definiendo con total precisión sus metas de corto plazo y KPIs de aprendizaje. La <em>ambigüedad de rol</em> es el enemigo principal de la retención y la causa del mayor estrés en las primeras semanas.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>5. Autonomía y One-on-One (La Retroalimentación)</h4>
            <p>
              En sus primeros 30 días, el colaborador nuevo debe experimentar un acompañamiento constante mas no asfixiante. Las reuniones breves e individuales de 15 minutos una vez a la semana (One-on-Ones) con el jefe de área son indispensables para despejar dudas operativas y brindarle retroalimentación oportuna, fomentando su autonomía constructiva.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>6. Bienestar y Entorno de Trabajo (La NOM-035)</h4>
            <p>
              Evalúa la alineación a los entornos organizacionales favorables exigidos por la legislación de la STPS en México. El clima de trabajo debe evitar sobrecargas de trabajo excesivas o jornadas extenuantes que fomenten el burnout y la violencia laboral, construyendo en su lugar una cultura de empatía, soporte social y balance de vida.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Cumplimiento de la NOM-035 con Bienvenidos Dignas</h3>
            <p>
              La implementación de un diagnóstico formal y periódico de la Experiencia del Empleado (EX) durante el onboarding es una de las evidencias documentales más contundentes y valoradas por las inspecciones físicas de la Secretaría del Trabajo y Previsión Social (STPS) en México al auditar la <strong>NOM-035</strong>.
            </p>
            <p>
              Bajo la reglamentación legal, las empresas mexicanas deben promover activamente entornos de trabajo saludables y favorables. Demostrar que tu organización evalúa el Journey del colaborador de manera formal, detecta a tiempo cuellos de botella de estrés operativo e implementa planes correctivos inmediatos para darles soporte humano y herramientas, constituye un blindaje legal y estratégico de excelencia.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Profesionaliza la EX de tu Organización con Talentoría</h3>
            <p>
              Nuestra aplicación de autodiagnóstico digital te brindará un excelente punto de partida rápido para tu equipo de Recursos Humanos. Sin embargo, para estructurar e instrumentar programas formales de experiencia del empleado integrados a gran escala con tu cultura de negocio y software de talento, es sumamente recomendable contar con el respaldo de un consultor experto.
            </p>
            <p>
              La consultora líder en retención del talento <strong>Talentoría</strong> diseña, digitaliza e implementa viajes de inducción memorables a la medida en México:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Mapeo de Journey del Empleado (EX Mapping):</strong> Diseñamos detalladamente cada punto de interacción y contacto de tus nuevos ingresos para erradicar fricciones operativas y elevar el orgullo de marca empleadora.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Certificación de Buddy Program:</strong> Formamos, certificamos e instrumentamos redes de mentores internos capacitados en habilidades empáticas y de liderazgo situacional.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Medición Automatizada de Pulso:</strong> Integramos sistemas automatizados para capturar la satisfacción de tus empleados nuevos de manera periódica, correlacionándolos con la retención y el ROI.</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Enlaces de Desarrollo de Experiencia (EX)" />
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
              <span className="hero-badge">Diseño de Experiencia</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Quieres que te ayudemos a auditar y optimizar tu EX de bienvenida?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Una experiencia del empleado premium durante el onboarding reduce la rotación temprana en un 82% e incrementa la productividad inicial en un 70%.
              </p>
              <p>
                Completa tus datos en el formulario lateral y un consultor senior en experiencia del empleado (EX) y psicología organizacional de <strong>Talentoría</strong> se pondrá en contacto contigo para realizar una auditoría de tu Journey inicial sin costo.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
