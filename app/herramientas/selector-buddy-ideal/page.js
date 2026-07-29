import BuddyClient from './BuddyClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Selector de Buddy Ideal — Emparejar Mentores de Inducción',
  description: 'Usa gratis nuestro selector dinámico de Buddy (mentor guía) para emparejar a tus nuevos colaboradores con mentores internos basados en compatibilidad y perfil.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/selector-buddy-ideal/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/selector-buddy-ideal/' },
};

export default function SelectorBuddyPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Selector de Buddy Ideal' },
  ];

  const relatedLinks = [
    { label: 'Checklist del Primer Día', href: '/herramientas/checklist-primer-dia/', icon: '📝' },
    { label: 'Test de Clima de Bienvenida', href: '/herramientas/test-clima-bienvenida/', icon: '🧠' },
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' },
  ];

  const faqs = [
    {
      q: '¿Qué es exactamente un "Buddy" en el proceso de onboarding?',
      a: 'Un Buddy (compañero guía o mentor de bienvenida) es un colaborador experimentado de la empresa, de nivel jerárquico similar al del nuevo ingreso, asignado voluntariamente para brindarle acompañamiento social e informal en sus primeras semanas. Su tarea principal es ayudar a resolver dudas prácticas y cotidianas de la convivencia diaria, facilitando una inmersión social sin el temor a ser evaluado.',
    },
    {
      q: '¿Qué criterios de emparejamiento son los más importantes?',
      a: 'Los tres criterios esenciales de la metodología de Talentoría son: 1) Pertenencia al mismo departamento o área funcional, lo que garantiza el entendimiento del contexto técnico; 2) Compatibilidad en estilos de aprendizaje o rasgos de personalidad, facilitando una comunicación fluida; y 3) Una antigüedad recomendada de al menos 1.5 o 2 años en la compañía, lo que asegura que el Buddy conozca profundamente la cultura informal del negocio.',
    },
    {
      q: '¿Cómo evalúo el desempeño de los Buddies en mi empresa?',
      a: 'La mejor práctica es aplicar encuestas de pulso muy breves a los nuevos ingresos tras su primera semana y primer mes, preguntándoles sobre el soporte social y cercanía que experimentaron por parte de sus mentores. Al finalizar los 90 días, Recursos Humanos debe dar un reconocimiento público o incentivo a los Buddies por su valiosa aportación a la retención de talento.',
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
            <span className="hero-badge">Soporte Social y Mentoría</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Selector Dinámico del Buddy (Mentor Guía) Ideal
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Acelera la integración social de tus nuevos ingresos. Ingresa los datos del colaborador de nuevo ingreso, gestiona tus mentores internos activos y ejecuta nuestro algoritmo de compatibilidad para encontrar la pareja perfecta.
            </p>
          </div>

          {/* RENDER THE CLIENT BUDDY MATCHER */}
          <BuddyClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              La Metodología del Buddy Program: La Clave de la Socialización Organizacional
            </h2>
            <p>
              En la inmensa mayoría de las empresas en México, el proceso de inducción de personal tradicional se enfoca casi en un 100% en la transferencia de información racional y técnica: diagramas de procesos, configuraciones de software, firma de contratos y pláticas corporativas. Sin embargo, la ciencia del comportamiento organizacional demuestra que el principal factor de adaptabilidad y felicidad laboral inicial no es el conocimiento técnico, sino **la integración social**.
            </p>
            <p>
              El aislamiento social y la sensación de soledad durante las primeras semanas constituyen la causa principal de la deserción voluntaria temprana. Cuando un colaborador no cuenta con a quién preguntarle una duda sencilla o cotidiana ("¿dónde se come?", "¿cómo pido papelería?", o "¿cuáles son las reglas informales de convivencia?") por temor a ser evaluado o parecer incompetente ante su jefe directo, su nivel de estrés y cortisol se dispara.
            </p>
            <p>
              Implementar formalmente un <strong>Buddy Program</strong> (Programa de Compañero Guía) estructurado es la vacuna más efectiva contra la desconexión del talento. Al dotar al nuevo ingreso de un mentor cercano e informal desde su primer día, la empresa abre una puerta de confianza y calidez humana que detiene la rotación temprana y acelera la curva de productividad a la mitad de tiempo.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Los Roles y Responsabilidades Clave de un Buddy</h3>
            <p>
              Es fundamental aclarar que un Buddy **no es un supervisor técnico ni un capacitador formal**. Su labor se sitúa en la dimensión humana y social de la bienvenida. Las principales responsabilidades metodológicas diseñadas y certificadas por <strong>Talentoría</strong> para un mentor guía son:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Primer Contacto Cálido:</strong> El Buddy debe ser la primera persona en presentarse con el nuevo ingreso el Día 1, dándole un recibimiento cálido y un recorrido por las instalaciones físicas o una videollamada de bienvenida.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>La Sesión de Café de 20 Minutos:</strong> Una charla informal y sin presiones de trabajo durante los primeros tres días para platicar sobre la vida cotidiana de la oficina, los canales informales de comunicación y responder dudas cotidianas.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Socialización del Equipo:</strong> Introducir formalmente al colaborador con los miembros del departamento, invitándolo a comer o integrarse a las dinámicas de grupo presenciales o virtuales.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Fomento de Canales de Ayuda:</strong> Actuar como un puente seguro y libre de juicios para que el nuevo ingreso externe sus dudas logísticas o de cultura organizacional.</li>
            </ul>

            <h3 style={{ marginTop: '2rem' }}>La NOM-035: El Blindaje Legal del Soporte Social</h3>
            <p>
              En el escenario regulatorio de las empresas mexicanas, el Buddy Program posee una relevancia que va mucho más allá del bienestar humano: es un pilar contundente para el cumplimiento de la <strong>NOM-035-STPS-2018</strong>.
            </p>
            <p>
              La norma exige obligatoriamente a todos los patrones la promoción de un entorno organizacional favorable y la prevención activa de factores de riesgo psicosocial en los centros de trabajo. Uno de los factores más vigilados y sancionados por las inspecciones de la Secretaría del Trabajo es la **falta de soporte social en el trabajo**.
            </p>
            <p>
              Estructurar, documentar y certificar un Buddy Program donde cada nuevo colaborador tenga asignado un mentor formal con registros de actividades e inducciones constituye una de las mejores evidencias documentales de cumplimiento normativo, demostrando que la empresa fomenta activamente las relaciones de confianza, la comunicación asertiva y el soporte humano mutuo entre sus colaboradores.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Estructura un Buddy Program de Clase Mundial con Talentoría</h3>
            <p>
              Nuestra herramienta gratuita te brinda el emparejador preliminar ideal para tus analistas de Recursos Humanos. Sin embargo, operar un programa masivo a nivel corporativo nacional, capacitar en habilidades de escucha y empatía a los mentores de manera formal, y auditar la calidad del proceso requiere especialización.
            </p>
            <p>
              La firma de consultoría estratégica <strong>Talentoría</strong> es la autoridad líder en México en el diseño e implementación de programas corporativos de acompañamiento y Buddy Programs:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Capacitación y Certificación de Buddies:</strong> Talleres formativos presenciales y virtuales sobre liderazgo situacional, comunicación asertiva, escucha activa y psicología laboral para tus mentores internos.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Kit y Manual del Buddy Corporativo:</strong> Diseño de manuales interactivos de marca corporativa con directrices, agendas semanales de actividades y dinámicas listas para ejecutar.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Auditoría Metodológica del Acompañamiento:</strong> Implementación de encuestas de pulso automatizadas para medir el impacto de la mentoría y premiar el esfuerzo de retención de tus mentores estrella.</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Enlaces de Desarrollo de Mentoría y Soporte" />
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
              <span className="hero-badge">Acompañamiento Estratégico</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Quieres que te ayudemos a diseñar un Buddy Program Profesional?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Un Buddy Program estructurado e institucionalizado incrementa el compromiso social de tus nuevos ingresos en un 70%.
              </p>
              <p>
                Rellena el formulario del lateral. Un consultor senior especializado en desarrollo organizacional de <strong>Talentoría</strong> te brindará una sesión de asesoría estratégica sin costo para estructurar tu programa de mentores de bienvenida.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
