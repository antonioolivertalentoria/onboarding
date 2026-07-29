import OnboardingGenerator from '../../components/OnboardingGenerator';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Generador de Plan de Onboarding — Crear Hoja de Ruta de Inducción',
  description: 'Usa nuestra herramienta gratuita interactiva para generar planes de onboarding personalizados de 30 a 90 días. Ideal para esquemas remotos, híbridos y presenciales.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/generador-plan-onboarding/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/generador-plan-onboarding/' },
};

export default function GeneradorPlanPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Generador de Plan de Onboarding' },
  ];

  const relatedLinks = [
    { label: 'Calculadora de Costo de Rotación', href: '/herramientas/calculadora-costo-rotacion/', icon: '🧮' },
    { label: 'Checklist del Primer Día', href: '/herramientas/checklist-primer-dia/', icon: '📝' },
    { label: 'Selector de Buddy Ideal', href: '/herramientas/selector-buddy-ideal/', icon: '🤝' },
  ];

  const faqs = [
    {
      q: '¿Cómo funciona la personalización del departamento en la herramienta?',
      a: 'Nuestra herramienta carga automáticamente tareas críticas y especializadas según el área seleccionada: por ejemplo, configuración de entornos de desarrollo local en Tecnología, shadowing de ventas y uso de CRM en Ventas, o revisión de cierres y ERP en Administración. Esto garantiza la relevancia de las actividades.',
    },
    {
      q: '¿Cuál es la duración ideal para un plan de onboarding?',
      a: 'Aunque una semana cubre la inducción básica, la metodología recomendada por los consultores de Talentoría es de 90 días completos. El periodo de prueba oficial de 3 meses requiere acompañamiento continuo para garantizar que el nuevo ingreso alcance la autonomía operativa y la integración social y cultural total.',
    },
    {
      q: '¿Cómo adapto el plan generado a mi empresa?',
      a: 'Puedes generar la estructura base aquí, marcar las tareas completadas y copiar el plan en formato de texto plano con el botón "Copiar Plan". Luego, pégalo en tu sistema de gestión de tareas corporativo (Trello, Asana, Jira) o correo para personalizarlo aún más.',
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
            <span className="hero-badge">Herramienta 100% Interactiva</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Generador de Plan de Onboarding Personalizado
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Crea al instante una hoja de ruta estratégica estructurada por fases. Adapta las tareas clave al departamento, la duración y el esquema de trabajo de tu nuevo colaborador.
            </p>
          </div>

          {/* RENDER THE CLIENT TOOL */}
          <OnboardingGenerator />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              Metodología Estratégica para Diseñar Planes de Onboarding de Alto Impacto
            </h2>
            <p>
              El proceso de reclutamiento y selección representa un esfuerzo logístico y financiero considerable para cualquier empresa en México. Sin embargo, muchas organizaciones cometen el error de considerar que el trabajo ha concluido una vez que el candidato firma la oferta laboral. La realidad es que es en ese preciso momento cuando inicia la etapa más decisiva para garantizar el retorno de inversión de la contratación: <strong>el onboarding de personal</strong>.
            </p>
            <p>
              Un onboarding estratégico no consiste en llenar al nuevo colaborador de presentaciones corporativas aburridas en su primer día o hacerle firmar decenas de documentos burocráticos. Al contrario, se trata de una <strong>hoja de ruta integral de hasta 90 días</strong> que orquesta cuidadosamente su integración en cuatro dimensiones esenciales: cultural, social, técnica y de objetivos de negocio.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Las 4 Fases Clave de un Onboarding Profesional</h3>
            <p>
              Para estructurar un plan que realmente reduzca la rotación temprana y acelere la productividad, los consultores expertos de <strong>Talentoría</strong> recomiendan dividir el proceso de integración en fases lógicas y progresivas:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>1. Pre-Onboarding (La Fase Olvidada)</h4>
            <p>
              Esta fase comprende el periodo de tiempo que transcurre entre la aceptación formal de la oferta de trabajo y el primer día oficial del colaborador. Durante estos días, el nivel de incertidumbre y ansiedad del nuevo ingreso es elevado. Las mejores prácticas recomiendan mantener una comunicación proactiva y cercana. 
            </p>
            <p>
              Desde el punto de vista logístico, en esta fase deben gestionarse todos los accesos informáticos, cuentas de correo corporativas y la entrega del hardware de trabajo (computadora, monitor, accesorios). Si el esquema de trabajo es a distancia (remoto) o híbrido, enviar el kit de trabajo al domicilio del colaborador con anticipación genera un impacto psicológico sumamente positivo y reduce la fricción operativa del primer día.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>2. El Primer Día (Inmersión Cultural y Humana)</h4>
            <p>
              El propósito del primer día es muy simple: <strong>hacer sentir bienvenido, seguro y valorado al nuevo colaborador</strong>. Es un grave error programar más de 3 o 4 horas de videollamadas o reuniones en el primer día, ya que esto genera una alta fatiga cognitiva.
            </p>
            <p>
              Las tareas críticas del Día 1 deben centrarse en la socialización informal (como un café virtual de bienvenida o una comida de integración grupal) y en la inducción cultural profunda: explicar con pasión y anécdotas la misión, visión, historia y valores de la organización. Asimismo, la asignación formal de un <strong>Buddy</strong> (compañero guía) garantiza que el nuevo ingreso tenga a alguien de confianza a quien recurrir ante dudas cotidianas ("¿dónde se come?", "¿cómo pido papelería?", "¿cuál es el canal informal de Slack?").
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>3. La Primera Semana (Entrenamiento y Claridad de Expectativas)</h4>
            <p>
              Durante los primeros 5 días hábiles, el plan de onboarding debe girar en torno a la alineación del puesto. El nuevo colaborador y su líder directo deben sentarse a conversar detenidamente para aclarar expectativas de rendimiento y metas a corto plazo (primeros 30 y 90 días).
            </p>
            <p>
              En esta fase, la capacitación se especializa de acuerdo al departamento del colaborador. Por ejemplo, un desarrollador de software requiere configurar su entorno de desarrollo local y desplegar un cambio sencillo (Good First Issue) a producción; mientras que un ejecutivo comercial necesita entrenamiento intensivo en el CRM de ventas y realizar <em>shadowing</em> (observación activa) escuchando llamadas de ejecutivos senior.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>4. Primeros 30 a 90 Días (Autonomía y Retroalimentación)</h4>
            <p>
              El onboarding no concluye al terminar la primera semana. El periodo de prueba legal de 3 meses en México exige un acompañamiento estructurado durante este ciclo. Las actividades clave en esta fase final incluyen:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}> Reuniones periódicas One-on-One (15 minutos a la semana) entre colaborador y líder directo.</li>
              <li style={{ marginBottom: '0.5rem' }}> Finalización de su primer proyecto entregable autónomo de valor real para el equipo.</li>
              <li style={{ marginBottom: '0.5rem' }}> Sesión formal de retroalimentación de los primeros 30 días liderada por Recursos Humanos.</li>
              <li style={{ marginBottom: '0.5rem' }}> Evaluación integral del periodo de prueba y diseño de su plan de carrera profesional a largo plazo.</li>
            </ul>

            <h3 style={{ marginTop: '2rem' }}>Beneficios de Estandarizar tus Planes de Inducción con Talentoría</h3>
            <p>
              Aunque nuestra herramienta interactiva te brinda una estructura metodológica excepcional de forma gratuita, implementar un programa de inducción corporativo formal y de escala nacional requiere especialización. El equipo consultor de <strong>Talentoría</strong> diseña planes de onboarding corporativos a la medida de tu sector e infraestructura digital. 
            </p>
            <p>
              Ya sea que requieras desarrollar manuales de onboarding interactivos de marca corporativa, digitalizar la inducción en una plataforma LMS integrada con videos e infografías, capacitar formalmente a tus mentores internos bajo programas certificados de Buddy, u optimizar tus procesos operativos para cumplir estrictamente con los entornos de trabajo favorables exigidos por la NOM-035 de la STPS, Talentoría cuenta con las soluciones estratégicas perfectas para tu organización.
            </p>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Otras herramientas de inducción útiles" />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection faqs={faqs} />

      {/* CONTACT */}
      <section className="section bg-white" id="contacto">
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="hero-badge">Consultoría de Talento</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Deseas digitalizar y certificar tu Onboarding?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Convierte tus hojas de ruta en un programa corporativo robusto respaldado por metodologías de retención del talento certificadas.
              </p>
              <p>
                Llena el formulario del lateral y un especialista en diseño instruccional y psicología laboral de <strong>Talentoría</strong> se pondrá en contacto contigo para realizar una auditoría preliminar de tu plan actual sin costo alguno.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
