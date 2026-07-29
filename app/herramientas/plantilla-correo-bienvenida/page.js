import CorreoClient from './CorreoClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Plantilla de Correo de Bienvenida — Generar Correo de Inducción',
  description: 'Genera gratis plantillas de correo de bienvenida profesionales y personalizadas para nuevos ingresos. Elige tonos formales, cálidos o dinámicos.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/plantilla-correo-bienvenida/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/plantilla-correo-bienvenida/' },
};

export default function PlantillaCorreoPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Plantilla de Correo de Bienvenida' },
  ];

  const relatedLinks = [
    { label: 'Checklist del Primer Día', href: '/herramientas/checklist-primer-dia/', icon: '📝' },
    { label: 'Selector de Buddy Ideal', href: '/herramientas/selector-buddy-ideal/', icon: '🤝' },
    { label: 'Generador de Manual de Inducción', href: '/herramientas/generador-manual-induccion/', icon: '📖' },
  ];

  const faqs = [
    {
      q: '¿Con cuánta anticipación se debe enviar el correo de bienvenida?',
      a: 'La mejor práctica recomendada por los consultores de Talentoría es enviar el correo de bienvenida con 48 a 72 horas de anticipación al primer día de trabajo. Esto ayuda a erradicar la incertidumbre natural del nuevo colaborador, asegurando que cuente con toda la información logística de manera oportuna.',
    },
    {
      q: '¿Qué información crítica nunca debe faltar en el correo inicial?',
      a: 'Un correo de bienvenida excelente siempre debe incluir: 1) Fecha y hora exacta del ingreso; 2) Ubicación física o enlace digital de videollamada; 3) Qué ocurrirá en las primeras horas del primer día (agenda); 4) El nombre y cargo del Buddy asignado; y 5) Confirmación de la logística de equipos e instalaciones.',
    },
    {
      q: '¿Cuál es el mejor tono para redactar el correo de bienvenida?',
      a: 'Aunque depende de la cultura e identidad de la empresa, el tono "Cálido y Humano" es el más recomendado por los psicólogos organizacionales. Rompe el hielo de inmediato, reduce la ansiedad inicial del colaborador y proyecta una marca empleadora empática, cercana y profesional.',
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
            <span className="hero-badge">Comunicación y Marca Empleadora</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Generador de Correos de Bienvenida a Nuevos Colaboradores
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Estructura el primer contacto formal de manera impecable y empática. Elige el nombre del nuevo ingreso, su Buddy, la hora de entrada, la modalidad de trabajo y el tono de comunicación para obtener al instante una plantilla lista para copiar y enviar.
            </p>
          </div>

          {/* RENDER THE CLIENT EMAIL GENERATOR */}
          <CorreoClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              La Importancia de la Comunicación Escrita en el Pre-Onboarding
            </h2>
            <p>
              El periodo de tiempo que transcurre entre el momento en que un candidato acepta formalmente la oferta laboral y su primer día de trabajo oficial en la empresa (fase de **pre-onboarding**) suele estar caracterizado por una alta carga emocional. De acuerdo con estudios en psicología del trabajo, los nuevos ingresos experimentan una mezcla de emoción e incertidumbre sobre las dinámicas del nuevo entorno.
            </p>
            <p>
              Durante estos días críticos de silencio institucional, el colaborador nuevo se pregunta constantemente: "¿realmente fue una buena decisión unirme a esta empresa?", "¿estaré a la altura del puesto?", o "¿qué pasará el primer día?". Si la organización permanece en silencio absoluto y no se comunica activamente, esta incertidumbre debilita el entusiasmo del trabajador, elevando el riesgo de que acepte una contraoferta laboral de último minuto o de que inicie su primer día con altos niveles de estrés defensivo.
            </p>
            <p>
              El <strong>correo de bienvenida de Recursos Humanos</strong> es la primera pieza oficial de comunicación escrita que el colaborador recibe antes de ingresar. Lejos de ser un simple aviso administrativo de rutina, representa una <strong>poderosa herramienta de marca empleadora (employer branding) y retención estratégica</strong> que establece de inmediato un tono de cercanía, orden institucional y alta profesionalidad.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Los 5 Elementos Esenciales de un Correo de Bienvenida de Alto Impacto</h3>
            <p>
              Para que la primera comunicación escrita cumpla su propósito de infundir confianza y erradicar la desorganización, los especialistas de <strong>Talentoría</strong> recomiendan incorporar obligatoriamente cinco elementos logísticos y emocionales en la redacción:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>1. Claridad Logística Absoluta</h4>
            <p>
              El correo debe disipar cualquier duda operativa de forma directa. Debe indicar con total claridad la fecha y hora oficial de entrada, la ubicación física de las oficinas (con mapas si es necesario) o bien el enlace digital de la videollamada para modalidades de Home Office, previniendo retrasos o confusiones de última hora.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>2. El Viaje del Día 1 (Agenda)</h4>
            <p>
              Anticipar brevemente qué ocurrirá en las primeras horas del primer día del colaborador reduce notablemente la ansiedad cognitiva. Explicar que la bienvenida incluirá una sesión administrativa de Recursos Humanos, una inmersión cultural de la empresa, y una comida de integración grupal le da al colaborador una reconfortante sensación de control.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>3. Asignación del Buddy (Mentor Guía)</h4>
            <p>
              Presentar formalmente en el texto al <strong>Buddy</strong> asignado (su compañero guía) y explicar que este mentor social de confianza estará en contacto con él durante sus primeras horas para resolver dudas cotidianas le brinda al nuevo ingreso un enorme soporte humano e informal de primer nivel.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>4. Confirmación de Hardware y TI</h4>
            <p>
              Asegurar que todas sus herramientas informáticas y accesos de red (cuentas de correo, contraseñas seguras, VPN, plataformas corporativas) han sido debidamente configuradas y preparadas por el equipo de TI demuestra que la empresa valora y respeta la productividad de sus nuevos elementos desde su primer minuto laboral.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>5. Un Tono Alineado a la Cultura Corporativa</h4>
            <p>
              La voz institucional del correo debe corresponder fielmente a los valores vividos de la organización. Un tono <em>Cálido y Humano</em> es excelente para la gran mayoría de los giros; un tono <em>Formal y Corporativo</em> es ideal para sectores de finanzas y legal; y un tono <em>Dinámico e Informal</em> conecta estupendamente con empresas creativas o del ecosistema startup tecnológico.
            </p>

            <h3 style={{ marginTop: '2rem' }}>La NOM-035: Comunicación y Soporte Social Oportuno</h3>
            <p>
              La formalización de los flujos de comunicación con el nuevo personal mediante correos estructurados no solo beneficia la experiencia humana del trabajador, sino que constituye un valioso argumento en el cumplimiento de la <strong>NOM-035-STPS-2018</strong>.
            </p>
            <p>
              La norma exige obligatoriamente a los patrones en México promover un entorno organizacional favorable y prevenir riesgos psicosociales en el trabajo. Uno de los factores más sancionados por las auditorías de la Secretaría del Trabajo es la falta de claridad en las tareas y la ausencia de soporte social. 
            </p>
            <p>
              Demostrar de forma documental que la empresa se comunica proactivamente antes del Día 1, aclara el rol y asigna mentores sociales (Buddies) estructurados es la prueba irrefutable de que tu organización fomenta activamente el bienestar y la seguridad en el trabajo desde el inicio.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Estandariza tu Comunicación Organizacional con Talentoría</h3>
            <p>
              Nuestra herramienta interactiva gratuita te dará una excelente plantilla personalizada en segundos. Sin embargo, para rediseñar de fondo todos los canales de comunicación de tu Journey del colaborador, integrando automatizaciones digitales y videos interactivos, es sumamente recomendable contar con un socio experto.
            </p>
            <p>
              La firma de consultoría estratégica de talento <strong>Talentoría</strong> te ofrece soluciones completas de comunicación de marca empleadora en México:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Rediseño de Canales de Comunicación:</strong> Estructuramos y redactamos todos los correos del Journey de onboarding, desde la carta de oferta hasta el cierre de los 90 días.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Digitalización de Bienvenidas:</strong> Diseñamos e implementamos portales de onboarding digitalizados interactivos con videos y manuales de bienvenida a la medida de tu marca.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Capacitación en Liderazgo y Buddy Program:</strong> Formamos a tus líderes directivos y mentores internos en habilidades empáticas y de comunicación asertiva organizacional.</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Enlaces de Comunicación Interna Recomendados" />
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
              <span className="hero-badge">Comunicación Organizacional</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Deseas digitalizar y profesionalizar tu comunicación interna?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Una primera impresión impecable y empática reduce la deserción temprana de talento en tu organización en un 82%.
              </p>
              <p>
                Rellena el formulario del lateral. Un consultor senior especialista en diseño instruccional y comunicación de talento de <strong>Talentoría</strong> se pondrá en contacto contigo para realizar una auditoría de tus canales sin costo.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
