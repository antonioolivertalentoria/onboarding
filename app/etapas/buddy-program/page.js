import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Buddy Program: Guía de Mentoría y Acompañamiento en Onboarding',
  description: 'Descubre cómo implementar un Buddy Program estratégico. Aprende a seleccionar mentores entre pares, definir responsabilidades y acelerar la socialización organizacional.',
  alternates: { canonical: 'https://guiaonboarding.com/etapas/buddy-program/' },
  openGraph: { url: 'https://guiaonboarding.com/etapas/buddy-program/' },
};

export default function BuddyProgramPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Etapas del Onboarding', href: '/etapas/' },
    { label: 'Buddy Program' },
  ];

  const roleComparison = [
    {
      actor: 'Buddy (Compañero Asignado)',
      foco: 'Adaptación sociocultural e informalidad de la rutina diaria.',
      tareas: 'Explicar las "reglas no escritas", presentar al equipo en el almuerzo, responder dudas operativas rápidas sin juzgar.',
      limites: 'No evalúa el desempeño, no asigna tareas oficiales de trabajo y no autoriza permisos o vacaciones.'
    },
    {
      actor: 'Líder / Supervisor Directo',
      foco: 'Desempeño técnico, metas operativas y alineación al puesto.',
      tareas: 'Definir objetivos de la posición (KPIs), evaluar el rendimiento técnico, dar retroalimentación formal y autorizar proyectos.',
      limites: 'No suele encargarse de la logística informal diaria ni del acompañamiento social de carácter constante.'
    },
    {
      actor: 'Capital Humano (RRHH)',
      foco: 'Estructura metodológica, legalidad e inmersión corporativa.',
      tareas: 'Gestionar contratos e IMSS, impartir la inducción cultural general, capacitar a los Buddies y auditar el avance del plan.',
      limites: 'No supervisa las tareas técnicas específicas de la posición ni acompaña al colaborador en su día a día departamental.'
    }
  ];

  const relatedLinks = [
    { label: 'Inducción Corporativa', href: '/etapas/induccion-corporativa/', icon: '🏢' },
    { label: 'Inducción al Puesto', href: '/etapas/induccion-al-puesto/', icon: '⚙️' },
    { label: 'Evaluación del Periodo de Prueba', href: '/etapas/evaluacion-periodo-prueba/', icon: '🎯' },
    { label: 'Onboarding Remoto', href: '/modalidades/onboarding-remoto/', icon: '🌐' }
  ];

  const faqs = [
    {
      q: '¿Qué es exactamente un "Buddy" en el proceso de onboarding?',
      a: 'Un Buddy (o compañero mentor) es un colaborador activo de la organización que acompaña de manera voluntaria y cercana al nuevo ingreso durante sus primeras semanas. Su función principal es guiarlo en la integración social, resolver dudas informales cotidianas y transmitir de manera natural la cultura real de la empresa.'
    },
    {
      q: '¿Cómo se debe seleccionar a los colaboradores que participarán como Buddies?',
      a: 'Se deben buscar colaboradores que tengan al menos 6 meses de antigüedad en la empresa, muestren un desempeño técnico sólido, posean habilidades excepcionales de comunicación empática y sean verdaderos promotores de la cultura de la empresa. Se debe evitar asignar esta labor a personas saturadas de trabajo o con actitud negativa.'
    },
    {
      q: '¿El puesto de Buddy es remunerado o genera alguna compensación?',
      a: 'Generalmente no se compensa de forma monetaria directa para no desvirtuar el carácter voluntario y social de la mentoría. Sin embargo, las mejores empresas en México reconocen esta labor mediante incentivos no monetarios (menciones públicas en boletines, insignias digitales, regalos corporativos exclusivos) y la consideran un excelente indicador para futuros ascensos a roles de liderazgo.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Etapa 4 del Onboarding</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Buddy Program: Mentoría e Integración Social</h1>
          <p>
            Cataliza la adaptación social y cultural del nuevo talento. Reduce el estrés de los primeros días a través del acompañamiento estratégico de un compañero tutor certificado.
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
            
            <h2>¿Qué es el Buddy Program y por qué es vital?</h2>
            <p>
              El proceso de ingresar a una nueva compañía suele ser emocionalmente demandante. Incluso para los perfiles más experimentados y seguros de sí mismos, el primer mes laboral representa un bombardeo constante de nueva información, caras desconocidas, acrónimos indescifrables y sistemas informáticos ajenos. En este escenario, la soledad y la timidez del nuevo colaborador pueden actuar como barreras severas para su correcto desarrollo operativo.
            </p>
            <p>
              Aquí es donde entra en juego el <strong>Buddy Program</strong>. Es una metodología estructurada de mentoría entre pares que consiste en asignar a un colaborador experimentado de la empresa (denominado "Buddy" o compañero de bienvenida) para que guíe, apoye y socialice de manera informal con el nuevo ingreso durante sus primeros 30, 60 o 90 días.
            </p>
            <p>
              A diferencia del supervisor directo —cuya figura puede generar cierta distancia por su rol de autoridad y evaluación de desempeño—, el Buddy representa una figura de <strong>seguridad psicológica absoluta</strong>. Ante el Buddy, el colaborador recién incorporado puede realizar preguntas sencillas o cotidianas (tales como <em>"¿cómo se reserva una sala de juntas?"</em>, <em>"¿quién es la persona indicada para solicitar papelería?"</em> o <em>"¿dónde se suele comer a la hora del almuerzo?"</em>) sin el temor de ser juzgado o calificado de incompetente.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "El Buddy Program atiende la necesidad de pertenencia social del ser humano dentro del entorno de trabajo. Transforma la integración organizacional de un simple proceso de sistemas a una experiencia genuinamente humana y acogedora."
            </blockquote>

            <h2>Los Beneficios del Programa en Tres Vertientes</h2>
            <p>
              La implementación de este esquema de mentoría aporta valor de manera sustancial a tres actores fundamentales en el ecosistema laboral:
            </p>
            
            <h3>1. Beneficios para el Nuevo Colaborador</h3>
            <p>
              Experimenta una drástica reducción en los niveles de estrés y ansiedad laboral inicial. Logra una asimilación sumamente ágil de las "reglas no escritas" de la compañía, se integra rápidamente a las dinámicas de comunicación informal del equipo de trabajo y desarrolla un sentido de pertenencia temprano que fortalece su permanencia en la empresa.
            </p>

            <h3>2. Beneficios para el Buddy (Mentor)</h3>
            <p>
              Es una plataforma excepcional para el desarrollo de competencias de liderazgo blando (comunicación empática, escucha activa, mentoría y resolución de conflictos). Asimismo, ser seleccionado por el departamento de Capital Humano como un Buddy representa un reconocimiento público de su alto rendimiento y alineación con los valores de la empresa, lo cual eleva notablemente su propia motivación y lealtad.
            </p>

            <h3>3. Beneficios para la Organización y Líderes</h3>
            <p>
              Reduce de inmediato la carga de supervisión operativa y administrativa de carácter informal sobre los hombros del líder directo del equipo de trabajo. Adicionalmente, consolida y transmite la cultura organizacional de una generación de colaboradores a otra de manera orgánica, disminuyendo a su vez la rotación voluntaria durante el periodo crítico de prueba.
            </p>

            <h2>Matriz de Deslinde de Roles: Quién hace qué</h2>
            <p>
              Para evitar que el programa genere confusión operativa o sobrelapamiento de funciones, es vital delimitar las fronteras de acción del Buddy, del Líder Directo y del equipo de Capital Humano. A continuación se presenta el marco de comparación de responsabilidades recomendado:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Actor Clave</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Foco Primario</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '30%' }}>Responsabilidades Críticas</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '20%' }}>Límites de Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {roleComparison.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '1rem', fontWeight: '600' }}>{row.actor}</td>
                      <td style={{ padding: '1rem' }}>{row.foco}</td>
                      <td style={{ padding: '1rem' }}>{row.tareas}</td>
                      <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: 'bold' }}>{row.limites}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>Roadmap del Buddy Program para los primeros 90 días</h2>
            <p>
              Un Buddy Program de excelencia no debe ser improvisado. RRHH debe dotar a los Buddies de una guía estructurada paso a paso para organizar sus interacciones con el nuevo talento durante los 90 días de duración del programa:
            </p>
            
            <h3>Fase 1: Semana de Bienvenida (Contacto de Alta Frecuencia)</h3>
            <p>
              El Buddy realiza el primer contacto formal (vía correo o llamada) un día antes del ingreso para presentarse. El Día 1, lo recibe en la recepción, lo acompaña durante el almuerzo para presentarlo con el resto del equipo de trabajo y le muestra la ubicación de los servicios básicos corporativos. Durante toda la primera semana, el Buddy realiza una breve charla informal de 10 minutos al final de cada jornada diaria para resolver dudas rápidas de operación.
            </p>

            <h3>Fase 2: El Primer Mes (Soporte y Socialización Semanal)</h3>
            <p>
              Se agendan de forma fija sesiones breves (de 30 minutos) una vez a la semana para tomar un café o platicar informalmente. El objetivo de estas charlas semanales es evaluar el grado de adaptación del colaborador, platicar sobre la dinámica sociocultural del departamento de trabajo e identificar de manera preventiva posibles focos de frustración o malentendidos operativos.
            </p>

            <h3>Fase 3: Mes 2 y 3 (Acompañamiento Mensual y Cierre)</h3>
            <p>
              El contacto se espacia a una sesión mensual formal y pláticas casuales cotidianas de oficina. Al finalizar el día 90, coincidiendo con el fin del periodo de prueba legal del colaborador en México, el Buddy y el nuevo ingreso llenan un cuestionario final de retroalimentación cruzada y Capital Humano otorga al Buddy una constancia formal de participación en el programa.
            </p>

            <h2>Alineación al Soporte Social y la NOM-035 en México</h2>
            <p>
              Bajo los lineamientos e inspecciones de la <strong>NOM-035-STPS-2018</strong>, todos los patrones en la República Mexicana están obligados a adoptar medidas preventivas para eliminar los factores de riesgo psicosocial en el centro de trabajo. Uno de los factores preventivos más relevantes descritos explícitamente en la norma es el fomento del <strong>"Soporte Social"</strong> entre los trabajadores de la empresa.
            </p>
            <p>
              La norma conceptualiza el soporte social como las acciones de ayuda mutua, retroalimentación y compañerismo que se brindan los colaboradores entre sí para resolver problemas de trabajo o facilitar la adaptación al entorno laboral. 
            </p>
            <p>
              Implementar y documentar de manera formal un Buddy Program corporativo —capacitando a los mentores y recabando evidencias de sus agendas semanales de acompañamiento— constituye una de las <strong>mejores y más contundentes evidencias de cumplimiento</strong> ante cualquier inspección rutinaria de los inspectores de la STPS, demostrando el compromiso activo de la alta dirección empresarial con el bienestar del nuevo talento.
            </p>

            <p style={{ marginTop: '2rem' }}>
              En suma, estructurar un Buddy Program sistemático y certificado representa una inversión estratégica de alto rendimiento para Recursos Humanos, convirtiendo la adaptación social de los nuevos ingresos en un motor de retención del talento y promoviendo una cultura de compañerismo, confianza mutua y productividad colectiva.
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
      <FAQSection faqs={faqs} schemaId="buddy-program-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora las Siguientes Fases y Herramientas" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
