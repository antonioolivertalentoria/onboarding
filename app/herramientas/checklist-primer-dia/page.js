import ChecklistClient from './ChecklistClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Checklist del Primer Día Laboral — Lista de Tareas de Bienvenida',
  description: 'Crea, edita y descarga gratis tu checklist del primer día laboral para nuevos colaboradores. Personalizable para modalidades presencial, remota o híbrida.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/checklist-primer-dia/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/checklist-primer-dia/' },
};

export default function ChecklistPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Checklist del Primer Día' },
  ];

  const relatedLinks = [
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' },
    { label: 'Selector de Buddy Ideal', href: '/herramientas/selector-buddy-ideal/', icon: '🤝' },
    { label: 'Plantilla de Correo de Bienvenida', href: '/herramientas/plantilla-correo-bienvenida/', icon: '📧' },
  ];

  const faqs = [
    {
      q: '¿Por qué es fundamental contar con un checklist de inducción estructurado?',
      a: 'El primer día de un colaborador en la empresa suele estar cargado de nerviosismo e incertidumbre. Contar con un checklist estructurado evita la improvisación, garantiza que todas las áreas involucradas (TI, Administración, Operaciones) cumplan con sus tareas a tiempo y transmite una imagen de alta profesionalidad y orden corporativo desde el primer instante.',
    },
    {
      q: '¿Qué diferencia hay en el checklist de primer día para un colaborador remoto?',
      a: 'Para un trabajador a distancia, la logística física se desplaza a la logística de envíos. El checklist remoto prioriza la confirmación de la entrega del equipo de cómputo en su domicilio con días de anticipación, el envío seguro de contraseñas de acceso y la programación de videollamadas breves para evitar la fatiga digital y fomentar la socialización inicial.',
    },
    {
      q: '¿Cómo puedo integrar este checklist con mis sistemas internos?',
      a: 'Puedes personalizar la lista agregando tus tareas institucionales aquí y luego utilizar el botón "Copiar Checklist". Este texto formateado puede ser pegado en tus plataformas corporativas de gestión como Trello, Slack, Notion o correos electrónicos para delegar responsabilidades al equipo.',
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
            <span className="hero-badge">Organización y Logística</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Checklist Personalizable del Primer Día de Trabajo
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Asegura una experiencia de bienvenida impecable. Selecciona la modalidad de trabajo y el perfil operativo de tu nuevo ingreso para obtener tareas clave listas para marcar, complementar y copiar.
            </p>
          </div>

          {/* RENDER THE DYNAMIC CHECKLIST */}
          <ChecklistClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              La Ciencia Detrás del Primer Día: Cómo Diseñar una Bienvenida Impecable
            </h2>
            <p>
              El primer día de trabajo de un colaborador es un hito de alta carga emocional que deja una huella profunda en su relación a largo plazo con la empresa. Conocido en la psicología organizacional como el <strong>"efecto primacía"</strong>, los seres humanos tendemos a estructurar nuestros juicios y opiniones duraderas en base a las primeras impresiones experimentadas.
            </p>
            <p>
              Lamentablemente, en muchas empresas mexicanas impera la improvisación: el nuevo ingreso llega a la oficina y nadie lo espera en recepción; su computadora no ha sido configurada o carece de accesos de red; el jefe directo se encuentra en reuniones urgentes de última hora; y el colaborador pasa sus primeras ocho horas sentado en un escritorio vacío leyendo reglamentos viejos. Esta alarmante desorganización destruye de inmediato el entusiasmo del recién contratado, sembrando dudas sobre su decisión de unirse a la compañía y disparando el riesgo de abandono prematuro.
            </p>

            <h3 style={{ marginTop: '2rem' }}>La Regla de Oro: Dividir la Logística en Dimensiones Clave</h3>
            <p>
              Para erradicar la desorganización, los equipos líderes de Recursos Humanos estructuran sus listas de control en base a cuatro dimensiones clave que resuelven las necesidades humanas e informáticas del trabajador:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>1. Logística y Herramientas (La Dimensión Operativa)</h4>
            <p>
              Un profesional no puede trabajar sin sus herramientas. Asegurar que la computadora, los monitores, las cuentas de correo electrónico, la VPN y los canales de mensajería corporativa (Slack, Teams) estén listos y configurados <strong>antes</strong> de la hora de entrada del colaborador es fundamental. 
            </p>
            <p>
              En esquemas presenciales, esto incluye también la asignación física de su escritorio limpio, silla ergonómica, credenciales de acceso peatonal o vehicular y papelería elemental. En esquemas de Home Office, requiere de una coordinación logística rigurosa para enviar y rastrear el equipo de hardware al domicilio del colaborador con al menos 48 horas de anticipación.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>2. Cumplimiento Legal y Expediente (La Dimensión Administrativa)</h4>
            <p>
              El Día 1 debe dar cierre formal al proceso de contratación. El checklist administrativo debe contemplar la firma del contrato individual de trabajo, la recopilación final de documentos personales para el expediente físico o digital (comprobante de domicilio, RFC, número de seguridad social, constancia de situación fiscal) y el alta definitiva ante el IMSS. Completar estos procesos en las primeras horas del día evita contingencias legales y multas operativas.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>3. Socialización e Integración (La Dimensión Humana)</h4>
            <p>
              El aislamiento social es el enemigo principal de la retención laboral. El checklist del primer día debe contemplar momentos explícitos para que el colaborador interactúe con sus nuevos pares en un entorno informal. 
            </p>
            <p>
              Agendar una comida de bienvenida presencial financiada por la empresa, o bien un café virtual de 20 minutos con dinámica de integración rápida, rompe el hielo y reduce los niveles de cortisol y estrés. Asignar formalmente al <strong>Buddy</strong> en este primer día le da al colaborador un compañero guía de confianza para despejar dudas cotidianas sin el temor a ser juzgado.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>4. Inmersión Cultural (La Dimensión de Identidad)</h4>
            <p>
              Para fomentar el orgullo de pertenencia desde el inicio, el primer día debe incluir una sesión dedicada a la cultura de la empresa: su historia, fundadores, misión de negocio, valores institucionales, código de ética y, sobre todo, cómo su puesto contribuye al propósito trascendente de la organización.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Cumplimiento de la NOM-035 con Bienvenidos Dignas</h3>
            <p>
              Bajo los lineamientos de la <strong>NOM-035-STPS-2018</strong>, todos los patrones en México tienen la obligación de promover un entorno organizacional favorable y prevenir la violencia laboral o factores de riesgo psicosocial. El estrés por desinformación (ansiedad producida al no saber qué hacer ni tener claro el rol) es catalogado como un factor nocivo.
            </p>
            <p>
              Proporcionar un checklist interactivo del primer día, donde el colaborador vea la secuencia ordenada de lo que ocurrirá en su bienvenida y reciba retroalimentación y acompañamiento oportuno, constituye un excelente sustento de cumplimiento normativo ante una auditoría física de la STPS, demostrando que la empresa fomenta activamente el soporte social y la claridad de roles.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Profesionaliza tu Onboarding con el Respaldo de Talentoría</h3>
            <p>
              Utilizar un checklist digital gratuito como este te dará una excelente ventaja competitiva inicial. Sin embargo, para escalar este proceso en organizaciones con plantillas masivas, múltiples sucursales o regulaciones operativas estrictas, es sumamente recomendable contar con un socio experto.
            </p>
            <p>
              La firma de consultoría estratégica <strong>Talentoría</strong> es especialista en reestructurar y auditar procesos de inducción corporativa en México. El equipo de Talentoría te ofrece:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Estandarización de Procesos:</strong> Diseño e integración de manuales de políticas de onboarding y checklists integrales compartidos de forma automática entre TI, Compras, RRHH y Operaciones.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Capacitación de Mentores:</strong> Programas formativos presenciales y digitales para certificar a los "Buddies" de tu empresa en habilidades empáticas y de liderazgo situacional.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Auditoría Metodológica:</strong> Evaluación profunda de la experiencia de bienvenida para identificar cuellos de botella y mejorar tus KPI de retención temprana.</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Enlaces y Recursos de Inducción Recomendados" />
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
              <span className="hero-badge">Contacto Consultoría</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Deseas digitalizar tus procesos de inducción?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Un primer día ordenado se traduce en un incremento en el compromiso del talento del 82%. Ahorra tiempo operativo y optimiza tu logística.
              </p>
              <p>
                Rellena el formulario del lateral. Un consultor de <strong>Talentoría</strong> analizará de la mano de tu equipo tus flujos de trabajo e implementará una plataforma digitalizada de bienvenida adaptada a tu cultura laboral.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
