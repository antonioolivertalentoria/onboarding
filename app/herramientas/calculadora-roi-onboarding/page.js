import RoiClient from './RoiClient';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import ContactForm from '../../components/ContactForm';
import ExpertCallout from '../../components/ExpertCallout';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Calculadora de ROI de Onboarding de Personal — Justificar Presupuesto',
  description: 'Calcula gratis el retorno de inversión (ROI) financiero de profesionalizar tu programa de onboarding con nuestro simulador interactivo para RRHH.',
  alternates: { canonical: 'https://guiaonboarding.com/herramientas/calculadora-roi-onboarding/' },
  openGraph: { url: 'https://guiaonboarding.com/herramientas/calculadora-roi-onboarding/' },
};

export default function CalculadoraRoiPage() {
  const breadcrumbsItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Herramientas', href: '/herramientas/' },
    { label: 'Calculadora de ROI de Onboarding' },
  ];

  const relatedLinks = [
    { label: 'Calculadora de Costo de Rotación', href: '/herramientas/calculadora-costo-rotacion/', icon: '🧮' },
    { label: 'Evaluador de Madurez de Onboarding', href: '/herramientas/evaluador-madurez-onboarding/', icon: '🎯' },
    { label: 'Diagnóstico de Experiencia de Empleado (EX)', href: '/herramientas/diagnostico-experiencia-empleado/', icon: '🔍' },
  ];

  const faqs = [
    {
      q: '¿Cómo se demuestra ante el Director de Finanzas (CFO) la rentabilidad del onboarding?',
      a: 'La mejor forma es presentándole números fríos y análisis de costo de oportunidad. En lugar de argumentar que el onboarding "hace más felices a los empleados", demuéstrale que reducir la deserción temprana en un 40% (métrica promedio obtenida por Talentoría) le ahorrará cientos de miles de pesos al año en reclutamientos fallidos, capacitando a los nuevos elementos de forma mucho más ágil.',
    },
    {
      q: '¿Cuál es una inversión estándar en un programa de onboarding por persona?',
      a: 'Depende del perfil. Para perfiles operativos en plantas o retail, la inversión promedio oscila entre los $1,500 y $3,000 MXN (manuales de inducción, material de bienvenida básico y horas de capacitación). Para perfiles administrativos, especializados o gerencias, puede ir de los $5,000 a los $12,000 MXN debido a hardware personalizado, cursos de certificación y licencias de software.',
    },
    {
      q: '¿Qué porcentaje de ROI se considera saludable en Recursos Humanos?',
      a: 'Cualquier proyecto de talento que devuelva un ROI superior al 15% o 20% es catalogado como sumamente rentable por los departamentos de planeación financiera. Con el onboarding estratégico, los retornos de inversión suelen superar con creces el 100% y 200% debido a que el costo financiero de la rotación (pérdida de salarios y productividad) es desproporcionadamente mayor a la inversión en la bienvenida.',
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
            <span className="hero-badge">Rentabilidad en RR.HH.</span>
            <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
              Calculadora de Retorno de Inversión (ROI) del Onboarding
            </h1>
            <p style={{ maxWidth: '750px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Demuestra con precisión matemática y finanzas corporativas la rentabilidad de estructurar tu proceso de bienvenida. Simula el ahorro neto anual y el porcentaje de retorno para justificar presupuestos ante la Dirección General.
            </p>
          </div>

          {/* RENDER THE ROI CLIENT CALCULATOR */}
          <RoiClient />
        </div>
      </section>

      {/* STRATEGIC SEO TEXT (+1000 words) */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="markdown-content">
            <h2 style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              De Centro de Costos a Socio Estratégico: Cómo Hablar el Lenguaje del CFO
            </h2>
            <p>
              Tradicionalmente, los departamentos de Recursos Humanos en México han sido clasificados erróneamente por la alta dirección como un "centro de costos" o un área puramente operativa y transaccional encargada de pagar nóminas, archivar expedientes y organizar eventos corporativos de integración.
            </p>
            <p>
              Para romper este paradigma limitante y consolidarse como verdaderos socios estratégicos del negocio (<strong>HR Business Partners</strong>), los líderes de gestión de talento deben aprender a traducir el impacto de sus iniciativas en el lenguaje predilecto de los directores generales y de finanzas: <strong>las finanzas y el Retorno de Inversión (ROI)</strong>.
            </p>
            <p>
              El diseño de un onboarding de personal profesional no es un proyecto de bienestar subjetivo para "consentir" a los nuevos empleados con kits de bienvenida vistosos. Muy por el contrario, representa una <strong>estrategia de mitigación de pérdidas financieras críticas</strong> que incide de manera directa en el EBITDA y la rentabilidad neta de la organización.
            </p>

            <h3 style={{ marginTop: '2rem' }}>La Fórmula Matemática Detrás del ROI del Onboarding</h3>
            <p>
              Para demostrar la rentabilidad económica de un programa de inducción estandarizado de forma objetiva, la calculadora emplea la metodología recomendada por la Asociación Mexicana en Dirección de Recursos Humanos (AMEDIRH), estructurando la justificación financiera en tres pasos rigurosos:
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Paso 1: Medir la Pérdida Actual (Costo de la Inacción)</h4>
            <p>
              Consiste en calcular cuántos miles de pesos pierde la empresa en su esquema actual sin onboarding estructurado. Si tu organización contrata a 50 personas al año y pierde voluntariamente al 25% de ellas en sus primeros 90 días por falta de adaptación o desorganización (tasa estándar en México), significa que 12.5 colaboradores abandonan la empresa. Multiplicando esta deserción por un costo conservador de rotación de $45,000 MXN por baja, la fuga de capital silenciosa asciende a <strong>$562,500 MXN anuales</strong>.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Paso 2: Modelar el Beneficio (Costo de Rotación Evitado)</h4>
            <p>
              Numerosos estudios organizacionales comprueban que formalizar la integración con herramientas de inducción, Buddy Programs e inmersiones culturales programadas reduce la tasa de rotación temprana en promedio un <strong>40%</strong>. Al estabilizar la retención, la tasa de deserción inicial cae de un 25% a un 15%, logrando que el número de bajas descienda a solo 7.5 colaboradores al año. La consecuencia directa es que el gasto anual por rotación se contrae a $337,500 MXN, generando un <strong>ahorro bruto de $225,000 MXN anuales</strong>.
            </p>

            <h4 style={{ marginTop: '1.5rem', color: 'var(--secondary)' }}>Paso 3: Contrastar Contra la Inversión (ROI Neto)</h4>
            <p>
              Estructurar el programa corporativo requiere recursos. Si la empresa decide invertir un presupuesto de $3,000 MXN por persona en diseñar manuales interactivos, equipar kits de marca de bienvenida de alta calidad, adquirir software de seguimiento y capacitar a mentores directos, la inversión total para las 50 contrataciones es de $150,000 MXN al año. 
            </p>
            <p>
              Restando esta inversión al ahorro bruto, obtenemos un <strong>ahorro neto de $75,000 MXN</strong>. Al aplicar la fórmula estándar de Retorno de Inversión: <em>(Ahorro Neto / Inversión Total) x 100</em>, el resultado arroja un contundente <strong>50% de ROI</strong>. Esto significa que el proyecto no solo se autofinancia por completo en sus primeros meses, sino que le devuelve a la empresa $1.50 MXN por cada peso invertido.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Beneficios en Productividad y Cumplimiento Normativo (NOM-035)</h3>
            <p>
              La justificación económica del onboarding no se limita al ahorro por rotación evitada. Una integración metodológica de personal acelera significativamente la <strong>curva de aprendizaje</strong>. En un esquema reactivo, un empleado promedio tarda de 4 a 6 meses en alcanzar la autonomía plena; con un onboarding estratégico estructurado por <strong>Talentoría</strong>, este lapso se reduce a la mitad (2 a 3 meses), acelerando la facturación comercial, las ventas del CRM o la eficiencia de manufactura de tu planta.
            </p>
            <p>
              Adicionalmente, se promueve un entorno organizacional favorable alineado con las exigencias legales de la <strong>NOM-035 de la STPS</strong>, evitando multas onerosas por factores de riesgo psicosocial que atentan contra la salud mental y la seguridad en el trabajo de los empleados.
            </p>

            <h3 style={{ marginTop: '2rem' }}>Maximiza tu ROI Organizacional con el Respaldo de Talentoría</h3>
            <p>
              Nuestro simulador digital te brinda el caso de negocio preliminar ideal para tus juntas estratégicas de planeación de talento. Sin embargo, para llevar estos cálculos al plano real de tu empresa, integrando datos precisos de compensaciones y operando una digitalización formal, el respaldo estratégico de una firma especializada es indispensable.
            </p>
            <p>
              La consultora líder de capital humano <strong>Talentoría</strong> te acompaña a estructurar e implementar programas de onboarding masivos y a la medida de tu sector comercial:
            </p>
            <ul style={{ paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Construcción de Casos de Negocio:</strong> Redactamos y estructuramos defensas financieras formales listas para ser presentadas ante consejos de administración y directores de finanzas.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Optimización de Inversiones:</strong> Diseñamos y digitalizamos flujos interactivos de bienvenida que minimizan los costos por persona de la inducción mediante automatizaciones.</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>Certificación de Buddy Program:</strong> Estructuramos e implementamos mentorías internas que estabilizan la retención temprana, blindando la inversión.</li>
            </ul>
          </div>

          <ExpertCallout variant="inline" />

          {/* RELATED LINKS */}
          <div style={{ marginTop: '3rem' }}>
            <RelatedLinks links={relatedLinks} title="Enlaces de Análisis Financiero de Talento" />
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
              <span className="hero-badge">Rentabilizar Recursos</span>
              <h2 style={{ textAlign: 'left', marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                ¿Quieres que te ayudemos a justificar tu presupuesto ante la Dirección?
              </h2>
              <p style={{ fontSize: '1.1rem' }}>
                Un onboarding estandarizado y profesional reduce el costo de reclutamiento y capacitación a mediano plazo, protegiendo las finanzas de tu organización.
              </p>
              <p>
                Rellena el formulario del lateral. Un consultor senior de finanzas de Recursos Humanos de <strong>Talentoría</strong> programará una junta contigo para estructurar un caso de negocio financiero a la medida de los salarios y necesidades de tu empresa.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
