import ManualClient from './ManualClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Generador de Manual de Inducción de Personal — Estructurar Manual',
  description: 'Diseña gratis el índice y la estructura de tu manual de inducción o bienvenida de personal con nuestro generador interactivo.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/generador-manual-induccion/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/generador-manual-induccion/' },
};

export default function GeneradorManualPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Generador de Manual de Inducción' },
  ];

  const relatedLinks = [
    { label: 'Checklist del Primer Día', href: '/herramientas/checklist-primer-dia/', icon: '📝' },
    { label: 'Plantilla de Correo de Bienvenida', href: '/herramientas/plantilla-correo-bienvenida/', icon: '📧' },
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' },
  ];

  const faqs = [
    {
      q: '¿Qué es un manual de inducción de personal y para qué sirve?',
      a: 'Un manual de inducción o de bienvenida es un documento institucional básico que reúne la información clave de la empresa: su historia, misión, visión, organigrama, código de conducta, políticas internas de convivencia y directorio de contactos básicos. Sirve como la guía de referencia formal del nuevo colaborador en sus primeras semanas.',
    },
    {
      q: '¿Es obligatorio contar con un manual de bienvenida por ley en México?',
      a: 'Aunque la Ley Federal del Trabajo no exige explícitamente un documento con ese nombre exacto, sí obliga a los patrones a capacitar y adiestrar a los trabajadores sobre los riesgos de su trabajo y las medidas de seguridad básicas. Asimismo, bajo la NOM-035 de la STPS, las empresas deben formalizar la claridad de funciones y el soporte social, por lo que contar con un manual oficial documentado es la mejor defensa legal de la empresa.',
    },
    {
      q: '¿Cómo puedo redactar el manual final a partir de este índice?',
      a: 'Puedes copiar la estructura generada aquí con el botón "Copiar Estructura" y utilizarla como el esqueleto en tu software de edición preferido (Google Docs, Word, Canva). A partir de ahí, rellena cada sección con la información e imágenes de tu organización. Si requieres un diseño premium de marca empleadora, Talentoría cuenta con un equipo editorial experto para redactarlo y diseñarlo por ti.',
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
            <span className="hero-badge">Diseño Instruccional</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Generador de la Estructura de tu Manual de Inducción
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Crea al instante un índice estructurado y personalizado para tu manual de bienvenida corporativo. Define el nombre de tu empresa, tus valores, el giro de negocio y selecciona las políticas internas clave que necesitas formalizar.
            </p>
          </div>

          {/* RENDER THE CLIENT BUILDER */}
          <ManualClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              La Importancia de un Manual de Inducción de Personal Profesional
            </h2>
            <p>
              El proceso de asimilación e integración de un nuevo colaborador en la cultura de una organización requiere de canales formales y estables de información. En la gestión del talento, uno de los peores errores operativos radica en asumir que la comunicación oral informal es suficiente para guiar al trabajador ("pregúntale a tu compañero de al lado").
            </p>
            <p>
              La ausencia de documentación oficial no solo propaga desinformación y malas prácticas entre la plantilla, sino que genera una profunda inseguridad en el nuevo ingreso. Disponer de un <strong>Manual de Inducción o de Bienvenida de Personal</strong> estructurado, claro y visualmente atractivo constituye la piedra angular de un programa de onboarding exitoso. Funciona como una brújula corporativa que aclara dudas administrativas, establece los límites éticos y conductuales, y fortalece el orgullo de pertenencia del colaborador desde su primer instante.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Los 5 Pilares de un Manual de Bienvenida de Alto Impacto</h3>
            <p>
              Para que un manual de inducción sea verdaderamente leído y asimilado por el colaborador en lugar de guardarse en un cajón de escritorio, los expertos en diseño instruccional y psicología laboral de <strong>Talentoría</strong> recomiendan incorporar cinco pilares metodológicos:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>1. Inmersión Humana y Conexión Emocional</h4>
            <p>
              El manual no debe abrir de forma fría con las políticas de retardos o sanciones disciplinarias. Por el contrario, la primera sección debe dar una bienvenida cálida al colaborador. Incluir una carta empática y firmada por el Director General o los Fundadores humaniza la jerarquía organizativa. 
            </p>
            <p>
              Asimismo, narrar de forma amena y con hitos gráficos la historia de la fundación, evolución, y la misión y valores esenciales de la empresa despierta el orgullo y la alineación de propósitos (employer branding).
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>2. Claridad del Funcionamiento y Estructura</h4>
            <p>
              Esta sección ayuda al colaborador a ubicarse en el mapa organizativo general. Es fundamental incluir el organigrama corporativo actualizado con los nombres y fotos de los líderes de cada departamento. También debe describirse la oferta comercial de la compañía: cuáles son nuestras principales marcas, qué servicios vendemos, quiénes son nuestros clientes y qué nos diferencia de los competidores comerciales.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>3. Lineamientos, Políticas y Código de Ética</h4>
            <p>
              Constituye el marco regulador de la convivencia diaria. Es vital detallar por escrito las normas operativas que evitan malas interpretaciones: los horarios oficiales de entrada y salida, la tolerancia para retardos, la política para solicitar días de vacaciones, el código de vestimenta oficial (dresscode), las reglas de uso del correo, software e internet corporativo y las políticas de comprobación de viáticos y gastos de viaje.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>4. Protocolos de Seguridad e Higiene</h4>
            <p>
              En industrias de manufactura, logística, construcción y salud, este capítulo es el más crítico del documento. Debe detallarse el uso correcto del Equipo de Protección Personal (EPP), la ubicación de los extintores y botiquines médicos, los protocolos oficiales ante emergencias o sismos y las reglas de higiene laboral exigidas por la Secretaría de Salud y la Secretaría del Trabajo (STPS).
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>5. Directorio e Información del Acompañamiento</h4>
            <p>
              El manual debe ser práctico y útil para el día a día. Cerrar con un directorio detallado de contactos a los cuales recurrir en casos específicos (TI ante fallas de computadora, nóminas para dudas de pago, RH ante incidentes) y la explicación de cómo funcionará su <strong>Buddy Program</strong> y sus evaluaciones de desempeño le da al colaborador una alta sensación de control y confianza.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Cumplimiento Legal y Enlace con la NOM-035</h3>
            <p>
              Contar con un manual de inducción formalizado ante las autoridades laborales mexicanas es una de las defensas legales y metodológicas más robustas que tiene una empresa. Ante las inspecciones de la Secretaría del Trabajo y Previsión Social (STPS) en relación a la <strong>NOM-035</strong> de prevención de riesgos psicosociales, las empresas deben demostrar que definen con total claridad las funciones del puesto de trabajo y promueven la socialización constructiva.
            </p>
            <p>
              Entregar el manual de inducción bajo acuse formal de firma o a través de registros digitales es la prueba irrefutable de que la organización cumplió con capacitar e instruir a su nuevo personal en las normas éticas, responsabilidades claras de rol y canales de soporte social que previene el estrés y promueve entornos laborales favorables.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Diseño y Redacción Editorial de tu Manual con Talentoría</h3>
            <p>
              Nuestra herramienta gratuita te brinda un excelente índice personalizado. Sin embargo, redactar el manual completo con la voz institucional correcta, el diseño gráfico premium que alinee la marca de tu empresa, y los sustentos legales específicos de tu contrato colectivo requiere de un equipo multidisciplinario experto.
            </p>
            <p>
              La firma consultora <strong>Talentoría</strong> diseña, redacta y digitaliza manuales de inducción y bienvenida de personal de clase mundial en México:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Redacción Editorial Empática:</strong> Rellenamos cada capítulo con una prosa atractiva, directa y redactada por psicólogos y comunicólogos organizacionales.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Diseño e Identidad Visual:</strong> Diseñadores gráficos expertos estructuran tu manual interactivo con infografías de tu historia, organigramas limpios y colores de marca corporativos.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Formatos Digitales Interactivos:</strong> Creamos versiones en PDF navegables para teléfonos inteligentes, videos animados introductorios y micrositios web interactivos de bienvenida.</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Enlaces de Estructura de Onboarding Útiles" />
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
              <span className="hero-badge">Diseño Editorial</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Deseas redactar y diseñar el manual definitivo de tu empresa?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Un manual de bienvenida profesional disminuye en un 82% las probabilidades de deserción de tus nuevos colaboradores.
              </p>
              <p>
                Rellena el formulario del lateral y un editor especialista en comunicación de talento de <strong>Talentoría</strong> se pondrá en contacto contigo para cotizar y redactar un manual corporativo de bienvenida a la medida de tu organización.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
