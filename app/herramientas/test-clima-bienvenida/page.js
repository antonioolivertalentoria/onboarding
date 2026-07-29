import ClimaClient from './ClimaClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Test de Clima de Bienvenida — Termómetro de Inducción RRHH',
  description: 'Evalúa gratis el clima de bienvenida de tus nuevos colaboradores tras su primera semana laboral con nuestro test interactivo de clima inicial.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/test-clima-bienvenida/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/test-clima-bienvenida/' },
};

export default function TestClimaPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Test de Clima de Bienvenida' },
  ];

  const relatedLinks = [
    { label: 'Diagnóstico de Experiencia de Empleado (EX)', href: '/herramientas/diagnostico-experiencia-empleado/', icon: '🔍' },
    { label: 'Evaluador de Madurez de Onboarding', href: '/herramientas/evaluador-madurez-onboarding/', icon: '🎯' },
    { label: 'Plantilla de Correo de Bienvenida', href: '/herramientas/plantilla-correo-bienvenida/', icon: '📧' },
  ];

  const faqs = [
    {
      q: '¿Cuándo es el momento ideal para aplicar el Test de Clima de Bienvenida?',
      a: 'El momento óptimo para realizar esta evaluación inicial es al finalizar la primera semana laboral (el viernes del Día 5). En esta etapa, el colaborador ya ha experimentado el proceso de pre-onboarding, la inmersión del primer día y los primeros flujos de capacitación técnica, por lo que su percepción del clima inicial está fresca y documentada.',
    },
    {
      q: '¿Cómo ayuda este termómetro a prevenir la rotación temprana?',
      a: 'La rotación de personal en los primeros 30 días en México suele estar motivada por la frustración operativa y el aislamiento social. Al aplicar este test, Recursos Humanos puede detectar a tiempo a colaboradores descontentos y activar planes de intervención oportunos antes de que decidan presentar su renuncia formal.',
    },
    {
      q: '¿Se puede aplicar de forma anónima en mi empresa?',
      a: 'Para diagnósticos de clima general de bienvenida, puede ser anónimo. Sin embargo, para fines de onboarding estratégico individual, los consultores de Talentoría recomiendan aplicarlo con nombre y apellido para poder solucionar problemas específicos del nuevo colaborador (por ejemplo, enviarle de inmediato accesos de software faltantes).',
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
            <span className="hero-badge">Clima y Bienestar</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Test de Clima de Bienvenida del Nuevo Colaborador
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Mide la temperatura emocional y operativa de tus nuevos ingresos al término de su primera semana crítica. Evalúa claridad de metas, herramientas, socialización, liderazgo y cultura de forma ágil.
            </p>
          </div>

          {/* RENDER THE CLIENT THERMOMETER */}
          <ClimaClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              La Psicología del Clima Laboral Inicial: El Termómetro de la Retención
            </h2>
            <p>
              El concepto de <strong>clima organizacional</strong> ha sido estudiado extensamente por la psicología del trabajo debido a su profunda correlación con el rendimiento laboral, el compromiso y la permanencia de los empleados. Sin embargo, comúnmente las empresas mexicanas cometen el error de medir el clima laboral de forma anual o semestral, englobando a toda su plantilla en una sola encuesta masiva.
            </p>
            <p>
              Esta práctica tradicional omite un ciclo vital: **el periodo de adaptación inicial del colaborador**. El clima de bienvenida (<em>Onboarding Climate</em>) evalúa de forma específica las percepciones y sensaciones térmicas que experimenta un nuevo miembro de la organización durante sus primeros días y semanas en su nuevo entorno físico o virtual. 
            </p>
            <p>
              Capturar este termómetro de clima de forma oportuna es una de las estrategias preventivas más inteligentes y de mayor retorno financiero de los Recursos Humanos modernos. Al identificar rápidamente la insatisfacción operativa o el aislamiento social de los colaboradores recién integrados, podemos frenar la rotación silenciosa antes de que el talento decida presentar su renuncia voluntaria.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Los 5 Factores Críticos del Clima de Bienvenida</h3>
            <p>
              La metodología de diagnóstico diseñada y validada por los expertos de <strong>Talentoría</strong> agrupa el clima de inducción en cinco dimensiones fundamentales de alta influencia en el comportamiento humano:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>1. Claridad de Metas y Rol</h4>
            <p>
              Representa el nivel de entendimiento que tiene el colaborador sobre las expectativas de rendimiento de su puesto. La <em>ambigüedad de rol</em> (no saber con certeza qué hacer o cómo ser evaluado) es uno de los mayores detonadores de ansiedad y estrés en el trabajo. Clarificar de inmediato los objetivos del puesto y las responsabilidades del colaborador es el pilar de un desempeño exitoso.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>2. Logística Operativa e Informática</h4>
            <p>
              Mide la agilidad y el nivel de preparación técnica de la empresa para habilitar al trabajador. Un colaborador que pasa sus primeros días sin accesos a sistemas informáticos, sin correo corporativo, o batallando con hardware lento experimenta una alta frustración y siente que la organización es ineficiente y desordenada.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>3. Cercanía y Soporte del Supervisor</h4>
            <p>
              El líder directo es el representante primario de la organización para el nuevo empleado. Un supervisor ausente, frío o que improvisa la agenda de inducción transmite una señal devastadora de falta de interés. Por el contrario, un liderazgo cercano que programa One-on-Ones semanales y muestra interés empático acelera significativamente la integración del personal.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>4. Integración y Soporte de Pares</h4>
            <p>
              El ser humano posee una necesidad evolutiva de pertenencia social. Sentirse bienvenido por el equipo de trabajo y contar con el apoyo cotidiano de un compañero mentor (<strong>Buddy Program</strong>) actúa como un escudo emocional extraordinario frente a los nervios y desafíos operativos propios del nuevo puesto.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>5. Orgullo y Coherencia Cultural</h4>
            <p>
              Evalúa la congruencia entre las promesas de la marca empleadora y la realidad laboral cotidiana. Si en la inducción de personal se presumen valores de colaboración y puertas abiertas, pero en el día a día laboral imperan la exclusión o dinámicas autoritarias, el colaborador sufre una disonancia cognitiva profunda que aniquila de inmediato su compromiso ético y emocional con la compañía.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Alineación Estratégica con la NOM-035-STPS</h3>
            <p>
              Medir y documentar el clima de bienvenida de los colaboradores mediante encuestas estructuradas es una de las evidencias documentales más contundentes y valoradas por los inspectores de la Secretaría del Trabajo y Previsión Social (STPS) en México al auditar la <strong>NOM-035</strong>.
            </p>
            <p>
              Bajo las disposiciones legales vigentes, las organizaciones tienen la obligación de promover un entorno organizacional favorable y prevenir los riesgos psicosociales en el trabajo. Demostrar que tu empresa aplica un termómetro de clima a los nuevos ingresos y ejecuta planes de acción ágiles y documentados ante problemas operativos de bienestar demuestra con creces que tu organización fomenta de forma real y proactiva el soporte social, previniendo el estrés laboral y la violencia en el trabajo.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Implementa Termómetros de Clima Robustos con Talentoría</h3>
            <p>
              Nuestro test gratuito de clima de bienvenida te proporcionará un excelente diagnóstico rápido. Sin embargo, para estructurar e instrumentar sistemas de medición automatizados a gran escala, integrados de forma orgánica con tus sistemas internos de Recursos Humanos, es altamente recomendable contar con un socio consultor experto.
            </p>
            <p>
              La firma consultora <strong>Talentoría</strong> es especialista en auditoría y diseño de procesos de experiencia del empleado (EX) en México. El equipo de consultoría de Talentoría te ofrece:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Auditoría Completa de la Inducción:</strong> Realización de Focus Groups y diagnósticos profundos de la experiencia de bienvenida para erradicar las causas de la rotación temprana.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Estrategia de Buddy Program Certificado:</strong> Selección de mentores internos y diseño de manuales de acompañamiento social e integración a medida de tu sector.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Automatización de Encuestas de Pulso:</strong> Configuración tecnológica de termómetros rápidos en puntos estratégicos del Journey del colaborador (Día 1, Día 7, Día 30 y Día 90).</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Enlaces de Desarrollo de Clima Laboral" />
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
              <span className="hero-badge">Estabilizar Plantillas</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Deseas auditar y optimizar tu clima de bienvenida?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Un nuevo ingreso satisfecho en su primera semana tiene un 82% más de probabilidades de quedarse en la empresa por más de 3 años.
              </p>
              <p>
                Rellena el formulario del lateral. Un consultor senior de <strong>Talentoría</strong> especializado en psicología del trabajo se pondrá en contacto contigo para realizar una auditoría preliminar de tus procesos de bienvenida sin costo para tu organización.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
