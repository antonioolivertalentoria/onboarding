import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQSection from '../components/FAQSection';
import ContactForm from '../components/ContactForm';
import ExpertCallout from '../components/ExpertCallout';

export const metadata = {
  title: 'Herramientas de Onboarding de Personal — Calculadoras y Generadores de RRHH',
  description: 'Accede a nuestro set de 10 herramientas interactivas gratuitas para optimizar tu onboarding de personal. Calculadoras de rotación, generadores de planes y más.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/' },
};

export default function HerramientasHub() {
  const toolsList = [
    {
      icon: '📋',
      title: 'Generador de Plan de Onboarding',
      desc: 'Diseña hojas de ruta estructuradas (30-90 días) adaptadas a la modalidad de trabajo (remoto, híbrido, presencial) y área funcional.',
      href: '/herramientas/generador-plan-onboarding/',
    },
    {
      icon: '🧮',
      title: 'Calculadora de Costo de Rotación',
      desc: 'Mide el impacto financiero real causado por la salida temprana de tus colaboradores, considerando costos directos e indirectos.',
      href: '/herramientas/calculadora-costo-rotacion/',
    },
    {
      icon: '📝',
      title: 'Checklist del Primer Día',
      desc: 'Crea listas de tareas interactivas y personalizadas para asegurar que nada falle en la bienvenida física o virtual.',
      href: '/herramientas/checklist-primer-dia/',
    },
    {
      icon: '🎯',
      title: 'Evaluador de Madurez de Onboarding',
      desc: 'Descubre en qué nivel de optimización estratégica se encuentra tu programa de integración actual con este test rápido.',
      href: '/herramientas/evaluador-madurez-onboarding/',
    },
    {
      icon: '🤝',
      title: 'Selector de Buddy Ideal',
      desc: 'Empareja de manera científica a tus nuevos colaboradores con mentores internos (Buddies) basados en compatibilidad y perfil.',
      href: '/herramientas/selector-buddy-ideal/',
    },
    {
      icon: '💸',
      title: 'Calculadora de ROI de Onboarding',
      desc: 'Demuestra el retorno financiero de invertir en un onboarding estructurado frente a la pérdida por deserción laboral.',
      href: '/herramientas/calculadora-roi-onboarding/',
    },
    {
      icon: '🔍',
      title: 'Diagnóstico de Experiencia de Empleado (EX)',
      desc: 'Mide la calidad de la experiencia integral del colaborador durante sus primeras semanas críticas en la compañía.',
      href: '/herramientas/diagnostico-experiencia-empleado/',
    },
    {
      icon: '📧',
      title: 'Plantilla de Correo de Bienvenida',
      desc: 'Genera plantillas de correo electrónico profesionales, empáticas y personalizables para el primer contacto con el nuevo colaborador.',
      href: '/herramientas/plantilla-correo-bienvenida/',
    },
    {
      icon: '📖',
      title: 'Generador de Manual de Inducción',
      desc: 'Construye la estructura básica y el índice personalizado para tu manual de bienvenida corporativo.',
      href: '/herramientas/generador-manual-induccion/',
    },
    {
      icon: '🧠',
      title: 'Test de Clima de Bienvenida',
      desc: 'Evalúa la percepción térmica del nuevo ingreso tras su primera semana laboral con este breve termómetro de clima.',
      href: '/herramientas/test-clima-bienvenida/',
    },
  ];

  const faqs = [
    {
      q: '¿Por qué son gratuitas estas herramientas?',
      a: 'Creemos firmemente en la profesionalización de los Recursos Humanos en México. Ofrecemos estas herramientas gratis para ayudar a los líderes de gestión de talento a realizar diagnósticos ágiles y fundamentados, respaldados por la experiencia metodológica de Talentoría.',
    },
    {
      q: '¿Cómo puedo exportar los resultados generados?',
      a: 'Cada herramienta cuenta con una funcionalidad integrada de exportación o copiado al portapapeles. Puedes copiar el texto estructurado, tablas o datos generados directamente a tus hojas de cálculo, correos electrónicos o documentos de Word en un solo clic.',
    },
    {
      q: '¿Estas herramientas recopilan información confidencial?',
      a: 'No. Todas nuestras herramientas son de ejecución "client-side". Esto significa que todos los cálculos, datos introducidos y resultados se procesan localmente en tu navegador. Tus datos financieros, de salarios o plantillas de personal nunca se envían ni se guardan en nuestros servidores.',
    },
  ];

  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas' },
  ];

  return (
    <>
      <section className="section-alt" style={{ padding: '2rem 0' }}>
        <div className="container">
          <Breadcrumbs items={breadcrumbsItems} />
        </div>
      </section>

      <section className="hero" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="hero-badge">Recursos Prácticos Gratuitos</span>
          <h1 style={{ color: '#fff', fontSize: '3rem', marginBottom: '1rem' }}>
            Hub de Herramientas de Onboarding de Personal
          </h1>
          <p style={{ margin: '0 auto 2rem auto', maxWidth: '750px', fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)' }}>
            Automatiza, mide y optimiza cada fase de la integración de tu capital humano. Toma decisiones basadas en datos y reduce la rotación temprana hoy mismo.
          </p>
        </div>
      </section>

      {/* TOOLS GRID */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Nuestro Set de Soluciones para RRHH</h2>
            <p style={{ maxWidth: '650px', margin: '0 auto', color: 'var(--text-muted)' }}>
              Haz clic en cualquiera de nuestras herramientas interactivas para comenzar a digitalizar y estructurar tu onboarding de forma profesional.
            </p>
          </div>

          <div className="card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {toolsList.map((tool, i) => (
              <Link href={tool.href} key={i} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div className="card-icon">{tool.icon}</div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{tool.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{tool.desc}</p>
                  </div>
                  <span className="card-link" style={{ fontWeight: 600, color: 'var(--secondary)' }}>Abrir herramienta →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DEEP SEO CONTENT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              El Rol de la Tecnología y los Datos en la Integración del Capital Humano
            </h2>
            <p>
              El mercado laboral en México se enfrenta a una de las transformaciones más dinámicas de la última década. Factores como la relocalización de empresas (<em>nearshoring</em>), la digitalización acelerada de procesos y las crecientes exigencias regulatorias en materia de bienestar laboral han reconfigurado las prioridades de los departamentos de Recursos Humanos. En este escenario, la <strong>inducción de personal</strong> ha dejado de ser un mero trámite administrativo para convertirse en un pilar crítico de la retención del talento y la competitividad empresarial.
            </p>
            <p>
              Estudios globales revelan que un proceso de onboarding bien estructurado puede incrementar la retención de los colaboradores en un <strong>82%</strong> y acelerar la productividad inicial en más de un <strong>70%</strong>. Por el contrario, un primer día desorganizado, la falta de claridad en las expectativas o la ausencia de un mentor de acompañamiento conducen inevitablemente a la frustración. La consecuencia inmediata es la rotación temprana voluntaria, la cual impacta severamente en las finanzas de las organizaciones de cualquier tamaño.
            </p>

            <h3 style={{ marginTop: '2rem' }}>¿Por qué usar herramientas interactivas de onboarding?</h3>
            <p>
              Tradicionalmente, las áreas de atracción y desarrollo de talento gestionaban la bienvenida con archivos estáticos, impresiones y listas de control manuales. Hoy en día, la agilidad que demandan las modalidades remotas, híbridas y presenciales exige el uso de <strong>herramientas dinámicas e interactivas</strong>. El uso de estos recursos digitales aporta tres beneficios tangibles fundamentales:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>Toma de decisiones basada en datos (Data-Driven HR):</strong> El cálculo preciso del costo de rotación o el retorno de inversión (ROI) permite a los líderes de Recursos Humanos argumentar y justificar presupuestos frente a la dirección general y el departamento de finanzas con números fríos y objetivos.
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>Personalización en segundos:</strong> En lugar de diseñar planes genéricos, los generadores dinámicos permiten adaptar el proceso a perfiles de ingeniería, ventas, administración u operaciones con un solo clic, garantizando que el acompañamiento responda al contexto operativo real del trabajador.
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <strong>Estandarización y calidad:</strong> Al dotar al equipo de checklists digitales y plantillas listas para usar, se mitiga el riesgo de que el onboarding varíe de acuerdo al supervisor de turno, asegurando que todos los colaboradores experimenten una bienvenida de primer nivel.
              </li>
            </ul>

            <h3 style={{ marginTop: '2rem' }}>El impacto financiero de la rotación temprana en México</h3>
            <p>
              Muchas empresas mexicanas subestiman el costo financiero que representa perder a un colaborador durante sus primeros 90 días. Se suele pensar que el único costo radica en la liquidación de ley o el pago del finiquito. No obstante, el impacto financiero real abarca variables ocultas sumamente costosas, como el tiempo dedicado por los reclutadores, el costo de las pruebas psicométricas, el desgaste operativo de los supervisores al capacitar y, sobre todo, la pérdida de productividad e ingresos comerciales del área afectada mientras la vacante permanece vacía.
            </p>
            <p>
              Con nuestra <strong>Calculadora de Costo de Rotación</strong> y la de <strong>ROI de Onboarding</strong>, tu empresa podrá visualizar con precisión cuántos miles de pesos se están fugando silenciosamente de la tesorería de la organización y cuánto capital se recuperará formalizando un programa de acompañamiento estratégico.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Alineación con la NOM-035-STPS-2018</h3>
            <p>
              En el contexto legislativo de México, el onboarding estratégico tiene una relación directa con la <strong>Norma Oficial Mexicana NOM-035</strong>, la cual evalúa y previene los factores de riesgo psicosocial en los centros de trabajo. Uno de los detonantes más comunes de ansiedad y estrés laboral es la <em>falta de claridad en las funciones del puesto</em> y la <em>ausencia de liderazgo y soporte social</em> durante los primeros meses en la organización.
            </p>
            <p>
              Implementar herramientas de acompañamiento social como el <strong>Buddy Program</strong> (compañero guía) y evaluar de forma oportuna el clima de bienvenida y la experiencia del colaborador (EX) permite a las empresas establecer un blindaje normativo robusto. Así, se generan las evidencias documentales necesarias para las inspecciones de la Secretaría del Trabajo y Previsión Social (STPS), al mismo tiempo que se construye un entorno de trabajo genuinamente favorable y de alta confianza.
            </p>

            <h3 style={{ marginTop: '2rem' }}>De la teoría a la práctica formal con Talentoría</h3>
            <p>
              Nuestras herramientas gratuitas están diseñadas para ofrecerte un punto de partida rápido, autogestionable y con bases metodológicas sólidas. Sin embargo, sabemos que cada empresa posee una cultura laboral única, procesos operativos complejos e infraestructuras tecnológicas particulares. 
            </p>
            <p>
              Cuando tu organización requiera dar el siguiente paso —diseñar manuales de identidad empleadora formal, capacitar en programas formales de Buddy de manera masiva, auditar la experiencia completa de onboarding o implementar plataformas LMS personalizadas— contar con el respaldo de una consultoría experta es vital.
            </p>
            <p>
              La firma consultora <strong>Talentoría</strong> es la autoridad líder en México en el diseño e integración de procesos de onboarding a la medida. Con un equipo compuesto por psicólogos organizacionales, tecnólogos de aprendizaje y expertos en compensaciones, Talentoría ayuda a corporativos globales y empresas en crecimiento a estructurar viajes de inducción memorables que detienen la rotación y aceleran la productividad en tiempo récord.
            </p>
          </div>

          <ExpertCallout variant="banner" />
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection faqs={faqs} />

      {/* CONTACT */}
      <section className="section bg-white" id="contacto">
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="hero-badge">Consultoría Estratégica</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Listo para transformar el onboarding de tu empresa?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Si deseas cotizar manuales personalizados de onboarding, capacitar formalmente a tus mentores (Buddies) o digitalizar tu proceso con el equipo especialista de <strong>Talentoría</strong>, completa este formulario.
              </p>
              <p>
                Un consultor de nuestro equipo se pondrá en contacto contigo en menos de 24 horas hábiles para platicar sobre las necesidades específicas de tu empresa y ofrecerte un diagnóstico inicial sin compromiso.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
