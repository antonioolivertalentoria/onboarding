import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Offboarding Estratégico: Guía de Desvinculación de Personal',
  description: 'Aprende a estructurar un proceso de offboarding profesional y respetuoso en México. Protege tu marca empleadora, realiza entrevistas de salida efectivas y cumple con la LFT.',
  alternates: { canonical: 'https://guiaonboarding.com/etapas/offboarding/' },
  openGraph: { url: 'https://guiaonboarding.com/etapas/offboarding/' },
};

export default function OffboardingPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Etapas del Onboarding', href: '/etapas/' },
    { label: 'Offboarding Estratégico' },
  ];

  const offboardingChecklist = [
    {
      area: 'Capital Humano (RRHH)',
      accion: 'Cálculo de finiquito o liquidación de ley. Elaboración de convenios de terminación laboral voluntaria y constancias de trabajo.',
      plazo: 'Día de la notificación o último día de labores.',
      evidencia: 'Convenio firmado por ambas partes y recibo de finiquito timbrado.'
    },
    {
      area: 'Sistemas / TI',
      accion: 'Baja del correo institucional, revocación de accesos a servidores corporativos (VPN, CRM, ERP) y recolección de equipos (computadora, celular, etc.).',
      plazo: 'Inmediato a la hora de salida del último día.',
      evidencia: 'Checklist de activos firmado y ticket de TI cerrado.'
    },
    {
      area: 'Líder / Supervisor',
      accion: 'Coordinación del proceso de entrega-recepción de puesto. Traspaso de claves operativas y estado actual de proyectos pendientes.',
      plazo: 'Últimas dos semanas de labores (si aplica preaviso).',
      evidencia: 'Manual de entrega de proyectos aprobado.'
    },
    {
      area: 'Capital Humano (RRHH)',
      accion: 'Aplicación de la Entrevista de Salida estructurada y recolección de retroalimentación crítica sobre rotación y clima.',
      plazo: 'Último día de labores.',
      evidencia: 'Formulario de entrevista de salida completo y analizado.'
    }
  ];

  const relatedLinks = [
    { label: 'Etapas del Onboarding', href: '/etapas/', icon: '🗓️' },
    { label: 'Buddy Program', href: '/etapas/buddy-program/', icon: '🤝' },
    { label: 'Evaluación del Periodo de Prueba', href: '/etapas/evaluacion-periodo-prueba/', icon: '🎯' },
    { label: 'Calculadora de Costo de Rotación', href: '/herramientas/calculadora-costo-rotacion/', icon: '🧮' }
  ];

  const faqs = [
    {
      q: '¿Por qué un portal de onboarding incluye una sección de offboarding?',
      a: 'El ciclo de vida del colaborador es circular. Un excelente proceso de salida (offboarding) no solo previene riesgos legales e informáticos, sino que fomenta una red de excolaboradores ("alumni") que seguirán promoviendo tu marca empleadora en el mercado laboral y recomendando talento de confianza para futuras vacantes.'
    },
    {
      q: '¿Cuál es el objetivo principal de la Entrevista de Salida?',
      a: 'Su propósito principal es obtener información honesta y constructiva sobre los problemas internos de la empresa (clima laboral adverso, malas prácticas de liderazgo, desajustes salariales) que están motivando la rotación de personal, lo cual permite al área de RRHH implementar mejoras correctivas inmediatas.'
    },
    {
      q: '¿Cómo regula la Ley Federal del Trabajo la terminación de la relación laboral?',
      a: 'La LFT en sus Artículos 47 y 53 regula las causas de rescisión y terminación de las relaciones de trabajo. En caso de renuncia voluntaria, se debe pagar un finiquito (partes proporcionales de aguinaldo, vacaciones y prima vacacional). En caso de despido injustificado, corresponde una indemnización constitucional de 3 meses de salario integrado más prima de antigüedad.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Etapa 6 del Onboarding</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Offboarding Estratégico: Cerrando el Ciclo</h1>
          <p>
            Gestiona la desvinculación de personal con total profesionalismo, respeto y orden legal. Protege tu marca empleadora, mitiga riesgos de seguridad de la información y recaba retroalimentación valiosa contra la rotación.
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
            
            <h2>El Concepto de Offboarding Estratégico y su Vínculo con RRHH</h2>
            <p>
              En la gestión moderna del talento, el viaje del colaborador dentro de una compañía no es lineal: es circular. El ciclo de vida de un empleado (<em>employee lifecycle</em>) abarca desde la primera atracción del talento, el onboarding de bienvenida, su desarrollo técnico y, finalmente, su salida. Por este motivo, un portal dedicado a la excelencia en onboarding debe, por fuerza, dedicar una de sus fases fundamentales a la gestión de salidas: el <strong>offboarding estratégico</strong>.
            </p>
            <p>
              El offboarding se define como el proceso ordenado, profesional y empático mediante el cual una organización gestiona la salida de un colaborador, ya sea por renuncia voluntaria, jubilación, fin de proyecto o rescisión laboral. 
            </p>
            <p>
              Lamentablemente, el momento de la desvinculación suele ser el área más descuidada de las empresas mexicanas. Cuando un colaborador anuncia su salida, es habitual que la empresa asuma una actitud defensiva o de desinterés, cortando la comunicación de inmediato. Actuar de esta forma representa un grave error estratégico. Una desvinculación desordenada o conflictiva daña severamente el <em>employer branding</em> (marca empleadora), abre la puerta a riesgos críticos de seguridad de la información y nulifica la posibilidad de recopilar información valiosa para reducir la rotación laboral en el futuro.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "La manera en que una empresa despide a sus colaboradores define de forma más contundente su cultura y sus valores reales que la manera en que los contrata. Un cierre de ciclo digno y profesional es la última firma de tu marca empleadora."
            </blockquote>

            <h2>Los Tres Pilares Estratégicos del Offboarding</h2>
            <p>
              Un programa sólido de desvinculación debe estructurarse rigurosamente en torno a tres pilares de gestión organizacional:
            </p>

            <h3>1. Protección de la Marca Empleadora (Employer Branding)</h3>
            <p>
              En la era digital actual, plataformas como Glassdoor, Indeed o LinkedIn permiten a los excolaboradores opinar de manera anónima y abierta sobre las condiciones reales de trabajo y el trato recibido por sus antiguos empleadores. Un offboarding conflictivo o despectivo suele ser el detonante directo de evaluaciones negativas en internet que alejan al mejor talento del mercado durante sus procesos de búsqueda laboral. 
            </p>
            <p>
              Por el contrario, un colaborador que es despedido con respeto, empatía y con el pago justo y oportuno de sus prestaciones de ley, se convierte en un valioso "embajador de la marca empleadora" (alumni), que seguirá hablando con orgullo del negocio y refiriendo perfiles de alto nivel a futuro.
            </p>

            <h3>2. Seguridad Informática y Logística Corporativa</h3>
            <p>
              La salida de un colaborador representa una ventana crítica de riesgo para la seguridad de la información. Si el colaborador poseía accesos de administrador a las bases de datos de clientes, cuentas financieras, redes sociales de la empresa o plataformas operativas en la nube, y estas credenciales no son canceladas al instante de su desvinculación, la compañía se expone a fugas masivas de datos y hackeos. 
            </p>
            <p>
              Un flujo de offboarding estructurado exige la baja inmediata de todas sus licencias de software base, contraseñas de red y la recolección física documentada de activos del negocio (computadora portátil, claves de seguridad, token de nómina, teléfono corporativo e identificaciones).
            </p>

            <h3>3. Aprendizaje Organizativo (La Entrevista de Salida)</h3>
            <p>
              El colaborador que está a punto de dejar la empresa es la fuente de retroalimentación <strong>más honesta y transparente</strong> con la que contará Capital Humano. Al no tener el temor de represalias sobre su empleo actual, un excolaborador puede revelar problemas latentes en la organización que los líderes de departamento desconocían por completo: fallas severas de liderazgo de mandos medios, climas departamentales tóxicos, sobrecargas de trabajo excesivas o desajustes salariales alarmantes ante la competencia laboral del sector.
            </p>

            <h2>Preguntas Clave para una Entrevista de Salida Profesional</h2>
            <p>
              La entrevista de salida debe ser aplicada preferentemente por un profesional de Capital Humano ajeno al equipo de trabajo inmediato del colaborador. A continuación, compartimos las preguntas estructuradas clave recomendadas para recabar datos de alto impacto constructivo:
            </p>
            <ul>
              <li>
                <strong>Causa Primaria:</strong> <em>"¿Cuál es el factor determinante que te llevó a tomar la decisión de buscar un nuevo rumbo profesional fuera de nuestra organización?"</em>
              </li>
              <li>
                <strong>Evaluación de Liderazgo:</strong> <em>"¿Cómo describirías la relación laboral con tu jefe inmediato? ¿Consideras que te brindaba el soporte técnico y el reconocimiento necesario?"</em>
              </li>
              <li>
                <strong>Herramientas y Onboarding:</strong> <em>"Si recordamos tus primeros días en la empresa, ¿consideras que nuestro proceso de onboarding e inducción al puesto te preparó adecuadamente para las responsabilidades reales?"</em>
              </li>
              <li>
                <strong>Compensaciones y Beneficios:</strong> <em>"La oferta económica y de prestaciones de tu nueva empresa, ¿es sustancialmente superior a la que tenías con nosotros? ¿En qué medida?"</em>
              </li>
            </ul>

            <h2>Matriz de Responsabilidades y Checklist del Offboarding</h2>
            <p>
              Para garantizar que ninguna acción logística o legal quede al olvido, RRHH debe implementar la siguiente matriz de responsabilidades coordinada en el centro de trabajo:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '25%' }}>Área Responsable</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '40%' }}>Actividades Críticas</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '20%' }}>Plazo de Ejecución</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '15%' }}>Entregable</th>
                  </tr>
                </thead>
                <tbody>
                  {offboardingChecklist.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '1rem', fontWeight: '600' }}>{row.area}</td>
                      <td style={{ padding: '1rem' }}>{row.accion}</td>
                      <td style={{ padding: '1rem' }}>{row.plazo}</td>
                      <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: 'bold' }}>{row.evidencia}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>El Sustento Jurídico de la Desvinculación en México (LFT)</h2>
            <p>
              Toda terminación de la relación laboral en México debe estar estrictamente apegada a lo estipulado por la <strong>Ley Federal del Trabajo (LFT)</strong> para resguardar legalmente a la empresa ante demandas de carácter laboral.
            </p>
            <ul>
              <li>
                <strong>Terminación Voluntaria (Artículo 53, Fracción I):</strong> Consiste en el mutuo consentimiento de las partes. En este escenario, corresponde el pago de un <strong>finiquito</strong>, el cual contempla las partes proporcionales de aguinaldo, vacaciones, prima vacacional acumuladas a la fecha de la baja y prima de antigüedad (si el colaborador laboró más de 15 años).
              </li>
              <li>
                <strong>Rescisión sin Responsabilidad Patronal (Artículo 47):</strong> Ocurre ante faltas graves y justificadas del trabajador (tales como la acumulación de más de tres faltas injustificadas en un periodo de 30 días, presentarse a laborar en estado de ebriedad, cometer actos de violencia, etc.). La ley exige emitir por escrito el <strong>Aviso de Rescisión</strong> detallando motivos y fechas.
              </li>
              <li>
                <strong>Despido Injustificado / Liquidación:</strong> En caso de reestructuras o terminaciones unilaterales, corresponde pagar la <strong>indemnización constitucional</strong>: 3 meses de salario integrado, 20 días de salario por cada año de servicios prestados, prima de antigüedad de 12 días por año de labores y las prestaciones proporcionales correspondientes.
              </li>
            </ul>

            <p>
              La mejor práctica administrativa actual en la República Mexicana consiste en acudir ante el <strong>Centro de Conciliación Laboral</strong> de la entidad federativa correspondiente para ratificar de común acuerdo el convenio administrativo de terminación laboral voluntaria, lo cual dota de la máxima validez jurídica de cosa juzgada a la salida del colaborador, erradicando contingencias ante los tribunales.
            </p>

            <p style={{ marginTop: '2rem' }}>
              En suma, diseñar e implementar un estándar riguroso de offboarding estratégico cierra el ciclo de vida del colaborador de forma sumamente impecable, disminuye notablemente las brechas de seguridad interna de datos, brinda un blindaje legal ante el marco de la LFT y dota a Recursos Humanos de la inteligencia estratégica necesaria para mitigar la rotación laboral.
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
      <FAQSection faqs={faqs} schemaId="offboarding-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Navega por las Modalidades del Onboarding" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
