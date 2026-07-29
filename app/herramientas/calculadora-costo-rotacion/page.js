import RotacionClient from './RotacionClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Calculadora de Costo de Rotación de Personal — Calcular Fuga Financiera',
  description: 'Calcula gratis el impacto económico y el costo financiero de la rotación temprana de personal en tu organización con nuestra calculadora interactiva.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/calculadora-costo-rotacion/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/calculadora-costo-rotacion/' },
};

export default function CalculadoraRotacionPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Calculadora de Costo de Rotación' },
  ];

  const relatedLinks = [
    { label: 'Calculadora de ROI de Onboarding', href: '/herramientas/calculadora-roi-onboarding/', icon: '💸' },
    { label: 'Evaluador de Madurez de Onboarding', href: '/herramientas/evaluador-madurez-onboarding/', icon: '🎯' },
    { label: 'Diagnóstico de Experiencia de Empleado (EX)', href: '/herramientas/diagnostico-experiencia-empleado/', icon: '🔍' },
  ];

  const faqs = [
    {
      q: '¿Cómo se determina el costo por curva de aprendizaje (factor salarial)?',
      a: 'Nuestra calculadora utiliza coeficientes estándar de la industria (AMEDIRH y SHRM). Para puestos operativos, reemplazar a un colaborador equivale aproximadamente al 30% de su salario anual; para puestos administrativos, analistas y ejecutivos, es del 75%; y para gerencias o roles altamente especializados, puede dispararse del 150% al 200% debido al tiempo de entrenamiento y la escasez de talento.',
    },
    {
      q: '¿Qué costos ocultos de la rotación de personal no solemos registrar?',
      a: 'La mayoría de las empresas solo registran el costo del finiquito y la liquidación. Sin embargo, los costos reales más significativos son invisibles: el tiempo que el reclutador pasa buscando la vacante en lugar de desarrollar talento, el tiempo del jefe directo capacitando desde cero al nuevo ingreso, la baja productividad de los compañeros sobrecargados de trabajo y la pérdida de velocidad comercial con los clientes.',
    },
    {
      q: '¿De qué forma reduce el onboarding la rotación de personal?',
      a: 'Un onboarding estructurado e integral le proporciona al nuevo colaborador una guía de actividades clara, mentoría social (Buddy Program) y alineación de expectativas de rendimiento. Esto elimina la frustración del primer mes, acelera la integración cultural, y mitiga el estrés laboral, disminuyendo drásticamente la tasa de abandono voluntario durante el periodo de prueba.',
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
            <span className="hero-badge">Análisis Financiero de Talento</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Calculadora del Costo Real de Rotación de Personal
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Identifica la fuga de capital silenciosa provocada por la salida de colaboradores. Modifica las variables clave del puesto y los gastos de reemplazo para visualizar el costo anual y el ahorro estimado para tu empresa.
            </p>
          </div>

          {/* RENDER DYNAMIC CALCULATOR */}
          <RotacionClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              El Impacto Oculto de la Rotación Temprana: Un Diagnóstico Urgente para RR.HH.
            </h2>
            <p>
              La deserción laboral es uno de los desafíos más críticos y costosos en la gestión del capital humano en México. Con la llegada de nuevas inversiones industriales y comerciales, la competencia por el talento calificado se ha recrudecido. Esto provoca que muchos trabajadores abandonen sus puestos durante los primeros 90 días si sienten que la empresa no cumple sus expectativas, carece de estructura organizativa, o los somete a una bienvenida desorganizada e improvisada.
            </p>
            <p>
              Para las organizaciones, la pérdida de un colaborador en su periodo de prueba no es simplemente un contratiempo operativo: es una <strong>fuga financiera severa</strong>. Sin embargo, la contabilidad tradicional rara vez agrupa los gastos reales asociados a la rotación bajo una sola partida presupuestaria, dispersándolos entre viáticos, nóminas, facturas de bolsas de empleo, agencias externas de reclutamiento y pérdidas de productividad comercial. Esto genera una peligrosa ceguera corporativa que minimiza la gravedad de la rotación temprana.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Desglosando los Costos Directos e Indirectos de Reemplazo</h3>
            <p>
              Para comprender la magnitud financiera de la rotación, los analistas de compensaciones clasifican los costos asociados en dos categorías principales:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Costos Directos (Fáciles de Medir)</h4>
            <p>
              Son todos aquellos desembolsos en efectivo que la empresa realiza de forma explícita para desvincular a un empleado y contratar a otro:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Finiquitos y Liquidaciones:</strong> El pago proporcional de vacaciones, aguinaldo, prima vacacional y, en casos aplicables, indemnizaciones constitucionales de ley según la Ley Federal del Trabajo.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Publicación de Vacantes y Psicometrías:</strong> Tarifas pagadas a portales de empleo (LinkedIn, OCC, Indeed), licencias de software de reclutamiento (ATS) y compra de pruebas psicométricas y de honestidad.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Exámenes Médicos e Investigación Socioeconómica:</strong> Costo de los proveedores externos que realizan el filtro médico laboral y las visitas domiciliarias de investigación socioeconómica.</li>
            </ul>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Costos Indirectos (El "Iceberg" Financiero)</h4>
            <p>
              Representan la mayor parte del costo real de rotación, pero suelen pasar desapercibidos en los informes de dirección:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Tiempo de Reclutamiento de RRHH:</strong> Las horas que los analistas de atracción de talento dedican a filtrar currículums, agendar citas, realizar entrevistas iniciales y dar seguimiento administrativo en lugar de realizar proyectos estratégicos de desarrollo de talento.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Tiempo de Capacitación y Shadowing:</strong> Las horas de trabajo que el supervisor de área y los compañeros de equipo dedican a instruir, guiar y supervisar el trabajo del nuevo colaborador, interrumpiendo su propia productividad y prioridades comerciales.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Pérdida de Productividad (Vacante Desierta):</strong> Durante los días o semanas en que la posición permanece vacía, el resto del equipo debe sobrecargarse de trabajo (generando horas extra o cuellos de botella) o bien se detiene el flujo operativo y comercial, mermando los ingresos de la empresa.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Curva de Aprendizaje y Errores Operativos:</strong> Un colaborador nuevo no rinde al 100% de su capacidad desde el primer día. Durante su primer mes, su productividad suele rondar el 25%, ascendiendo paulatinamente. Además, el riesgo de cometer errores de servicio al cliente, fallas en la captura de información o mermas de manufactura se multiplica exponencialmente.</li>
            </ul>

            <h3 style={{ marginTop: '2rem' }}>El Vínculo Directo entre la Rotación y la NOM-035 de la STPS</h3>
            <p>
              En México, la rotación constante no solo daña las finanzas, sino que también enciende focos rojos ante las autoridades laborales. La <strong>NOM-035-STPS-2018</strong> obliga a todos los centros de trabajo a identificar, prevenir y canalizar los factores de riesgo psicosocial que dañan el bienestar de los trabajadores.
            </p>
            <p>
              Una empresa con alta rotación somete constantemente a su plantilla existente a sobrecarga de trabajo y jornadas laborales extendidas para cubrir a los ausentes. Asimismo, la falta de procesos claros de inducción genera una alta <em>ambigüedad de rol</em> (el colaborador no sabe con exactitud qué se espera de él ni cómo realizar sus tareas), lo cual es uno de los principales detonadores de estrés crónico y síndrome de burnout evaluados por la norma.
            </p>
            <p>
              Estructurar un onboarding profesional y estandarizado con el respaldo estratégico de <strong>Talentoría</strong> te permite crear un entorno laboral favorable que mitiga el riesgo de multas de la STPS y, paralelamente, estabiliza tu plantilla operativa y de confianza.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Estrategias de Retención con el Apoyo de Talentoría</h3>
            <p>
              ¿Cómo revertir los altos costos arrojados por la calculadora? La solución más efectiva es intervenir de forma experta en el proceso de bienvenida de la organización. El equipo consultor de <strong>Talentoría</strong> te ayuda a blindar el ingreso de talento mediante metodologías especializadas de retención:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Diseño de Journey del Colaborador:</strong> Mapeamos cada interacción del nuevo ingreso desde su firma de contrato hasta el día 90 para garantizar una experiencia sin fricciones y con una asimilación cultural de alto orgullo de pertenencia.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Buddy Program Certificado:</strong> Capacitamos a tus colaboradores experimentados para que funjan como mentores sociales altamente empáticos y eficientes, acelerando la integración social de tus nuevos elementos.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Auditorías de Clima y Experiencia Inicial:</strong> Implementamos termómetros rápidos para medir la satisfacción y percepción del personal nuevo en su primer día, primera semana y primer mes, permitiéndote tomar acciones correctivas antes de que decidan renunciar.</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Enlaces de Análisis de Talento Recomendados" />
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
              <span className="hero-badge">Detener la Fuga Financiera</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Deseas Diseñar una Estrategia para Disminuir tu Rotación?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Una inversión menor en onboarding estratégico puede ahorrarle cientos de miles de pesos al año a tu empresa en reclutamientos fallidos.
              </p>
              <p>
                Completa tus datos en el formulario adjunto. Un consultor senior de <strong>Talentoría</strong> especializado en el mercado laboral mexicano agendará una sesión de consultoría contigo para analizar los focos de rotación en tu sector y diseñar soluciones concretas.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
