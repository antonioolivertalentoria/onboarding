import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Inducción al Puesto: Plan de Capacitación Técnica del Talento',
  description: 'Aprende a estructurar un programa de inducción al puesto técnico altamente efectivo. Reduce el tiempo de la curva de aprendizaje, define KPIs y cumple con la LFT.',
  alternates: { canonical: 'https://guiaonboarding.com/etapas/induccion-al-puesto/' },
  openGraph: { url: 'https://guiaonboarding.com/etapas/induccion-al-puesto/' },
};

export default function InduccionAlPuestoPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Etapas del Onboarding', href: '/etapas/' },
    { label: 'Inducción al Puesto' },
  ];

  const weeklyPlan = [
    {
      semana: 'Semana 1: Observación Activa e Inmersión de Herramientas',
      objetivos: 'El colaborador asimila los flujos de trabajo generales, configura sus accesos del puesto y observa el desarrollo de actividades cotidianas junto a su líder y mentor.',
      entregables: 'Instalación de software de la posición completado; Sesiones de sombra (shadowing) con el equipo concluidas.',
      porcentaje: '25%'
    },
    {
      semana: 'Semana 2: Práctica Guiada y Tareas Iniciales de Baja Complejidad',
      objetivos: 'Ejecución de actividades reales bajo el acompañamiento directo de su supervisor o par técnico. Se promueve la retroalimentación correctiva inmediata.',
      entregables: 'Primeras 3 a 5 tareas técnicas del puesto resueltas y auditadas con cero errores críticos.',
      porcentaje: '50%'
    },
    {
      semana: 'Semana 3: Práctica Autónoma con Monitoreo Periódico',
      objetivos: 'El colaborador gestiona su flujo de trabajo de forma independiente. El líder o mentor realiza revisiones al final del día para resolver dudas y pulir procesos.',
      entregables: 'Entrega autónoma de los primeros reportes o proyectos de la semana; Evaluación intermedia de desempeño.',
      porcentaje: '75%'
    },
    {
      semana: 'Semana 4: Autonomía Operativa y Evaluación de Metas a 30 Días',
      objetivos: 'Integración plena al flujo diario de trabajo. Definición oficial de los KPIs definitivos que guiarán el resto de su periodo de prueba de 90 días.',
      entregables: 'Presentación de resultados del primer mes; Aprobación formal de la primera fase técnica de inducción.',
      porcentaje: '90%'
    }
  ];

  const relatedLinks = [
    { label: 'Pre-Onboarding', href: '/etapas/pre-onboarding/', icon: '📬' },
    { label: 'Buddy Program', href: '/etapas/buddy-program/', icon: '🤝' },
    { label: 'Evaluación del Periodo de Prueba', href: '/etapas/evaluacion-periodo-prueba/', icon: '🎯' },
    { label: 'Onboarding Presencial', href: '/modalidades/onboarding-presencial/', icon: '🏢' }
  ];

  const faqs = [
    {
      q: '¿Quién debe diseñar y ejecutar el contenido de la inducción al puesto?',
      a: 'El diseño del plan técnico de inducción debe ser un esfuerzo conjunto entre Capital Humano (que proporciona la estructura pedagógica y el formato) y el Líder Directo de la posición (quien conoce la operatividad real, los sistemas técnicos y los estándares de calidad del departamento). La ejecución recae directamente en el líder o en un par técnico experimentado.'
    },
    {
      q: '¿Qué es la "curva de aprendizaje" y cómo la optimiza este proceso?',
      a: 'La curva de aprendizaje es el lapso transcurrido desde el ingreso del colaborador hasta que alcanza el estándar de productividad y calidad requerido de forma autónoma. Sin una inducción al puesto estructurada, esta curva puede durar de 6 a 9 meses; mediante un plan de 4 semanas de capacitación técnica guiada, se puede reducir a la mitad.'
    },
    {
      q: '¿Es obligatorio por ley contar con un plan de adiestramiento en el puesto de trabajo?',
      a: 'Sí, la Ley Federal del Trabajo (LFT) en su Artículo 153-A establece la obligatoriedad patronal de proporcionar a todos los trabajadores capacitación y adiestramiento en su trabajo para elevar su nivel de vida y productividad, lo cual debe estar debidamente registrado ante las comisiones mixtas de la empresa y la STPS.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Etapa 3 del Onboarding</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Inducción al Puesto: El Camino a la Autonomía</h1>
          <p>
            Profesionaliza la capacitación técnica del nuevo colaborador. Diseña hojas de ruta semanales claras, establece objetivos de rendimiento tangibles y acelera de forma medible la productividad de cada posición.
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
            
            <h2>La Importancia Crítica de la Inducción Técnica</h2>
            <p>
              Mientras que la inducción corporativa se encarga de sintonizar el corazón y el comportamiento ético del colaborador con la cultura de la empresa, la <strong>inducción al puesto</strong> se encarga de habilitar sus manos y su intelecto para la ejecución técnica de su trabajo diario. Es, en esencia, la transferencia metodológica de conocimientos y destrezas operativas que le permitirán al nuevo talento alcanzar la plena autonomía en sus funciones.
            </p>
            <p>
              Desafortunadamente, muchas empresas en México cometen el grave error de asumir que porque un candidato cuenta con un excelente perfil curricular y años de experiencia en puestos similares, posee de inmediato la capacidad de desempeñarse al 100% de manera autónoma desde su primer día. Cada organización posee sus propios sistemas de software, flujos internos de aprobación de proyectos, niveles de calidad particulares y políticas operativas. 
            </p>
            <p>
              Abandonar a un colaborador a su propia suerte técnica genera altos niveles de frustración laboral, errores operativos severos que pueden dañar la relación con clientes finales, y la lamentable pérdida voluntaria de talento valioso durante el periodo inicial de adaptación.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "La inducción al puesto de trabajo no es una prueba de resistencia para ver si el colaborador sobrevive al caos; es un proceso pedagógico diseñado estratégicamente para facilitarle las herramientas y el acompañamiento que requiere para alcanzar el éxito operativo rápido."
            </blockquote>

            <h2>Los 4 Pilares del Plan de Capacitación Técnica</h2>
            <p>
              Un programa sólido de inducción al puesto de trabajo debe estructurarse metodológicamente en torno a cuatro pilares esenciales:
            </p>

            <h3>1. Definición Clara de Responsabilidades y Objetivos Iniciales</h3>
            <p>
              El colaborador debe recibir una copia clara y actualizada de la descripción oficial de su puesto. A partir de allí, se deben delimitar los objetivos primarios para sus primeros 30, 60 y 90 días. Es fundamental que estos objetivos iniciales sean realistas y estén diseñados para generar victorias tempranas (<em>quick wins</em>), lo cual refuerza significativamente su autoconfianza y motivación.
            </p>

            <h3>2. Capacitación en Herramientas de Software y Sistemas Propios</h3>
            <p>
              Cada puesto de trabajo requiere el dominio de tecnologías particulares (CRMs como Salesforce, ERPs como SAP, bases de datos internas, o plataformas de productividad especializadas). El plan de inducción técnica debe contemplar sesiones de entrenamiento de software específicas y guiadas, evitando que el colaborador aprenda bajo el método de "ensayo y error", lo cual puede poner en riesgo datos valiosos de la organización.
            </p>

            <h3>3. Definición de Indicadores de Rendimiento (KPIs)</h3>
            <p>
              Para erradicar la incertidumbre en el desempeño, el supervisor directo debe explicar detalladamente bajo qué métricas exactas será evaluada la labor del colaborador. Conocer cuáles son los parámetros de calidad, productividad y tiempos de respuesta esperados le brinda al nuevo ingreso el mapa de navegación claro que requiere para guiar su esfuerzo diario.
            </p>

            <h3>4. Procedimientos de Seguridad y Salud Ocupacional</h3>
            <p>
              Para puestos de carácter industrial, de salud o de manufactura en México, este pilar es una prioridad absoluta de vida o muerte. La inducción al puesto de trabajo debe incluir de forma prioritaria la capacitación en el uso adecuado del equipo de protección personal (EPP), protocolos de seguridad física y planes de evacuación de emergencia del área asignada.
            </p>

            <h2>Hoja de Ruta Metodológica: El Plan de 4 Semanas</h2>
            <p>
              El aprendizaje técnico y operativo debe ser un proceso sumamente progresivo e incremental. A continuación, compartimos el modelo de plan semanal de inducción recomendado para la mayoría de los perfiles profesionales y técnicos:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Semana / Fase</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '40%' }}>Objetivo Pedagógico</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '20%' }}>Evidencia / Entregable</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '15%' }}>Autonomía Estimada</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyPlan.map((plan, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '1rem', fontWeight: '600' }}>{plan.semana}</td>
                      <td style={{ padding: '1rem' }}>{plan.objetivos}</td>
                      <td style={{ padding: '1rem' }}>{plan.entregables}</td>
                      <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: 'bold' }}>{plan.porcentaje}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>Métricas del Onboarding Técnico: ¿Cómo medimos el éxito?</h2>
            <p>
              Para justificar la inversión de tiempo y recursos dedicados a un proceso de inducción estructurado, las organizaciones de alto desempeño en México monitorean las siguientes métricas operativas clave:
            </p>
            <ul>
              <li>
                <strong>Tasa de Error Inicial:</strong> El porcentaje de errores operativos, retrabajos o fallas del colaborador durante sus primeros 30 días en comparación con la media de la plantilla experimentada.
              </li>
              <li>
                <strong>Tiempo para Alcanzar la Autonomía (Time-to-Productivity):</strong> La cantidad exacta de días o semanas que le toma al nuevo colaborador alcanzar el estándar promedio de rendimiento esperado de la posición sin supervisión constante.
              </li>
              <li>
                <strong>Nivel de Satisfacción Técnica del Ingreso:</strong> Encuestas de pulso aplicadas al finalizar el mes 1, donde el colaborador valora la calidad y claridad de la capacitación técnica recibida.
              </li>
            </ul>

            <h2>Cumplimiento de la Ley Federal del Trabajo en México</h2>
            <p>
              Es fundamental que los equipos directivos y de Recursos Humanos reconozcan que la inducción al puesto de trabajo no es opcional desde una perspectiva estrictamente jurídica. El **Artículo 153-A** de la <strong>Ley Federal del Trabajo (LFT)</strong> vigente establece con total claridad que:
            </p>
            <p style={{ fontStyle: 'italic', background: 'var(--bg-soft)', padding: '1.25rem', borderLeft: '3px solid var(--primary)', borderRadius: 'var(--radius-sm)' }}>
              "Los patrones tienen la obligación de proporcionar a todos los trabajadores, y éstos a recibir, la capacitación o el adiestramiento en su trabajo que les permita elevar su nivel de vida, su competencia laboral y su productividad, conforme a los planes y programas formulados, de común acuerdo, por el patrón y el sindicato o sus trabajadores."
            </p>
            <p>
              El adiestramiento técnico en el puesto laboral tiene por objeto actualizar y perfeccionar los conocimientos y habilidades del trabajador en la aplicación de la tecnología y los sistemas de trabajo establecidos. El no contar con planes estructurados de capacitación y las actas de las comisiones mixtas de capacitación y adiestramiento puede detonar **sanciones administrativas graves** ante la Secretaría del Trabajo y Previsión Social (STPS).
            </p>

            <p style={{ marginTop: '2rem' }}>
              En conclusión, dotar a la organización de un marco riguroso de inducción al puesto de trabajo garantiza una drástica reducción en la curva de aprendizaje del nuevo talento, incrementa de inmediato la calidad operativa, previene los accidentes laborales y asegura el cumplimiento cabal de la normatividad laboral vigente en nuestro país.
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
      <FAQSection faqs={faqs} schemaId="induccion-puesto-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora las Siguientes Fases Metodológicas" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
