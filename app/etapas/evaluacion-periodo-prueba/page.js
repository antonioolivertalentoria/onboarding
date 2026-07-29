import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Evaluación del Periodo de Prueba: Plan de Onboarding de 90 Días',
  description: 'Guía técnica para estructurar la evaluación del periodo de prueba laboral de 90 días en México. Incluye plantillas del plan 30-60-90 días y marco de la LFT.',
  alternates: { canonical: 'https://guiaonboarding.com/etapas/evaluacion-periodo-prueba/' },
  openGraph: { url: 'https://guiaonboarding.com/etapas/evaluacion-periodo-prueba/' },
};

export default function PeriodoPruebaPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Etapas del Onboarding', href: '/etapas/' },
    { label: 'Evaluación de Periodo de Prueba' },
  ];

  const planCheckpoints = [
    {
      hito: 'Hito de los 30 Días: Aprender y Asimilar',
      foco: 'Entendimiento de sistemas corporativos, cultura laboral básica y dinámicas del equipo.',
      metas: 'Completar la inducción general y técnica de la posición; realizar tareas guiadas de baja complejidad; conocer a las contrapartes clave.',
      supervisor: 'Acompañamiento cercano. Reuniones diarias cortas. Evaluación de actitud, asimilación y uso de herramientas básicas.'
    },
    {
      hlto: 'Hito de los 60 Días: Colaborar e Implementar',
      foco: 'Autonomía de trabajo en funciones cotidianas. Integración plena y proactividad en el departamento.',
      metas: 'Ejecutar procesos de complejidad media de manera independiente; proponer mejoras en tareas sencillas; alta interacción en equipo.',
      supervisor: 'Feedback formal a la mitad del camino. Medición preliminar de KPIs de desempeño técnico y análisis de adaptabilidad social.'
    },
    {
      hito: 'Hito de los 90 Días: Optimizar e Innovar',
      foco: 'Pleno dominio del puesto, proactividad y entrega consistente de resultados alineados a las metas de la empresa.',
      metas: 'Liderar tareas de alta complejidad o proyectos específicos; proponer soluciones creativas a problemas departamentales.',
      supervisor: 'Evaluación final y formal de periodo de prueba. Decisión estratégica documentada sobre la continuidad contractual definitiva.'
    }
  ];

  const relatedLinks = [
    { label: 'Buddy Program', href: '/etapas/buddy-program/', icon: '🤝' },
    { label: 'Offboarding Estratégico', href: '/etapas/offboarding/', icon: '🚪' },
    { label: 'Calculadora de ROI de Onboarding', href: '/herramientas/calculadora-roi-onboarding/', icon: '💸' },
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' }
  ];

  const faqs = [
    {
      q: '¿Qué es exactamente el Plan de 30, 60 y 90 días en el onboarding?',
      a: 'Es una metodología estructurada que divide los primeros tres meses del nuevo colaborador en metas claras de asimilación y desempeño gradual. El primer mes se enfoca en el aprendizaje corporativo; el segundo mes, en la colaboración autónoma operativa; y el tercer mes, en la optimización del puesto y entrega autónoma de resultados.'
    },
    {
      q: '¿Cómo debe documentarse legalmente la evaluación del periodo de prueba en México?',
      a: 'Para dar validez legal según la Ley Federal del Trabajo (LFT), la empresa debe formalizar la existencia de un Contrato Individual de Trabajo sujeto a periodo de prueba. Las evaluaciones realizadas durante los 90 días deben estar documentadas por escrito y avaladas por la opinión formal de la Comisión Mixta de Capacitación, Adiestramiento y Productividad.'
    },
    {
      q: '¿Qué sucede si un colaborador no aprueba la evaluación a los 90 días?',
      a: 'Si se demuestra de forma documentada (mediante evaluaciones de KPIs y dictamen de la Comisión Mixta) que el colaborador no cumple con los requisitos y conocimientos necesarios, el patrón puede rescindir la relación laboral sin responsabilidad patronal, conforme a los términos legales del Artículo 39-A de la LFT.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Etapa 5 del Onboarding</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Evaluación del Periodo de Prueba</h1>
          <p>
            Domina el seguimiento de desempeño y asimilación cultural del nuevo talento. Implementa planes estratégicos de 30, 60 y 90 días alineados estrictamente al marco de la Ley Federal del Trabajo.
          </p>
        </div>
      </section>

      {/* BREADCRUMBS */}
      <div className="container" style={{ marginTop: '2rem' }}>
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      {/* MAIN TEXT CONTENT */}
      <section className="section bg-white" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            
            <h2>El Periodo de Prueba como Fase del Onboarding Estratégico</h2>
            <p>
              Una vez transcurridos los primeros días llenos de eventos de bienvenida, inducciones generales y adaptaciones de sistemas informáticos, entramos en la etapa más extendida e importante del onboarding: el <strong>seguimiento y evaluación del periodo de prueba</strong>. En esta fase, que habitualmente abarca los primeros 90 días del colaborador en la organización, el objetivo es verificar que la promesa de valor realizada durante el reclutamiento y la capacitación técnica se traduzca en un desempeño real, adaptabilidad y compromiso duradero.
            </p>
            <p>
              Desafortunadamente, muchas empresas en México consideran el "periodo de prueba" como una simple formalidad de contrato que expira de manera pasiva. Este enfoque pasivo es sumamente perjudicial. Sin un monitoreo estructurado, los problemas de desempeño, la falta de capacitación específica o la mala adaptación sociocultural solo salen a la luz cuando la rotación voluntaria ya es inminente o cuando el colaborador ha cometido errores de alto impacto financiero para el negocio.
            </p>
            <p>
              Un verdadero onboarding estratégico utiliza la metodología del <strong>Plan 30-60-90 días</strong>, la cual establece metas graduales de aprendizaje, metas de desempeño técnico y momentos específicos de retroalimentación constructiva recíproca entre el colaborador y su líder de departamento.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "La evaluación del periodo de prueba no debe plantearse como un examen sorpresa al final de los 90 días, sino como un proceso estructurado de acompañamiento con puntos de control claros que garanticen el éxito operativo del talento."
            </blockquote>

            <h2>La Metodología del Plan de 30-60-90 Días</h2>
            <p>
              Dividir el periodo de prueba en tres bloques de 30 días facilita una asimilación paulatina de responsabilidades, disminuyendo la sobrecarga de trabajo y la frustración inicial del colaborador. A continuación se detallan las metas e interacciones de cada hito:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', margin: '2.5rem 0' }}>
              {planCheckpoints.map((step, idx) => (
                <div key={idx} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '2.5rem', background: '#ffffff', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ marginTop: '0', color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>📍</span> {step.hito || step.hlto}
                  </h3>
                  <div style={{ marginTop: '1.25rem' }}>
                    <p style={{ fontSize: '0.95rem', margin: '0 0 0.75rem 0' }}><strong>Foco Estratégico:</strong> {step.foco}</p>
                    <p style={{ fontSize: '0.95rem', margin: '0 0 0.75rem 0' }}><strong>Metas y Entregables:</strong> {step.metas}</p>
                    <p style={{ fontSize: '0.95rem', margin: '0', color: 'var(--text-muted)' }}><strong>Rol del Supervisor / Feedback:</strong> {step.supervisor}</p>
                  </div>
                </div>
              ))}
            </div>

            <ExpertCallout variant="inline" />

            <h2>Preguntas Clave para el Feedback del Periodo de Prueba</h2>
            <p>
              Las sesiones de evaluación al día 30, 60 y 90 no deben ser monólogos rígidos del líder. Se recomienda estructurar una plática abierta e interactiva. A continuación compartimos las preguntas estratégicas recomendadas para recabar retroalimentación profunda:
            </p>
            <ul>
              <li>
                <strong>Claridad de Rol:</strong> <em>"¿Hay algún aspecto de tus responsabilidades diarias sobre el cual no tengas total claridad o consideres que difiere de lo platicado en tu proceso de reclutamiento?"</em>
              </li>
              <li>
                <strong>Habilitación Técnica:</strong> <em>"¿Consideras que has recibido el entrenamiento y el acceso a herramientas necesario para poder desempeñar tu trabajo diario con calidad?"</em>
              </li>
              <li>
                <strong>Integración Sociocultural:</strong> <em>"¿Cómo describirías tu relación actual con el resto de tus compañeros de departamento y con tu Buddy asignado? ¿Te sientes bienvenido?"</em>
              </li>
              <li>
                <strong>Focos de Frustración:</strong> <em>"¿Qué obstáculos operativos o burocráticos has detectado en este tiempo que estén frenando tu productividad o generando frustración laboral?"</em>
              </li>
            </ul>

            <h2>El Marco Jurídico del Periodo de Prueba en México (LFT)</h2>
            <p>
              Desde la perspectiva estrictamente legal en México, regularizar correctamente las evaluaciones del periodo de prueba es fundamental para resguardar los intereses de la empresa. La <strong>Ley Federal del Trabajo (LFT)</strong> en sus <strong>Artículos 39-A, 39-B y 39-D</strong> regula las relaciones de trabajo sujetas a periodo de prueba:
            </p>
            <ul>
              <li>
                <strong>Duración Legal Estándar:</strong> El periodo de prueba tiene una duración máxima de <strong>30 días</strong> para puestos generales y operativos.
              </li>
              <li>
                <strong>Puestos de Confianza y Dirección:</strong> Para directores, gerentes, administradores, personas que ejerzan funciones de dirección o administración general y personal técnico o profesional especializado, el periodo de prueba se puede extender legalmente hasta por <strong>180 días (6 meses)</strong>.
              </li>
              <li>
                <strong>Dictamen de la Comisión Mixta:</strong> Conforme al Artículo 39-A, si al término del periodo de prueba el patrón decide rescindir el contrato debido a que el trabajador no acreditó satisfacer los requisitos, deberá tomarse en cuenta la opinión de la **Comisión Mixta de Capacitación, Adiestramiento y Productividad** para proceder legalmente sin incurrir en despido injustificado.
              </li>
            </ul>
            
            <p>
              Toda rescisión de contrato bajo este supuesto exige la presentación de **evidencias documentales robustas y firmadas**, consistentes en las evaluaciones semanales o mensuales de desempeño que demuestren que el trabajador no superó satisfactoriamente los KPIs de adiestramiento técnico fijados desde su ingreso.
            </p>

            <p style={{ marginTop: '2rem' }}>
              En resumen, estructurar y ejecutar de manera metódica y oportuna las evaluaciones del periodo de prueba bajo la metodología de los 30, 60 y 90 días no solo acelera notablemente la productividad y maduración técnica del nuevo colaborador, sino que también brinda un blindaje legal ante cualquier contingencia administrativa o disputa ante las juntas y tribunales laborales de nuestro país.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERT CALLOUT BANNER */}
      <section className="section bg-white" style={{ padding: '0 0 6rem 0' }}>
        <div className="container">
          <ExpertCallout variant="banner" />
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection faqs={faqs} schemaId="periodo-prueba-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora las Siguientes Fases y Herramientas" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
