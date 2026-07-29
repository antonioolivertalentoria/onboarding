import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Pre-Onboarding: Guía de Preparación Logística y Bienvenida de RRHH',
  description: 'Aprende a estructurar un proceso de pre-onboarding exitoso. Reduce la ansiedad del nuevo colaborador, gestiona la logística de TI y optimiza el ingreso antes del primer día.',
  alternates: { canonical: 'https://guiaonboarding.com/etapas/pre-onboarding/' },
  openGraph: { url: 'https://guiaonboarding.com/etapas/pre-onboarding/' },
};

export default function PreOnboardingPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Etapas del Onboarding', href: '/etapas/' },
    { label: 'Pre-Onboarding' },
  ];

  const emailTemplateHR = `Asunto: ¡Bienvenido(a) a la familia de [Nombre de Empresa], [Nombre del Colaborador]! 🎉

Hola, [Nombre del Colaborador]:

Estamos sumamente entusiasmados por tu próxima incorporación a nuestro equipo el próximo [Fecha del Primer Día] a las [Hora de Ingreso]. Para nosotros, cada nuevo talento representa una pieza fundamental para alcanzar el propósito compartido que nos mueve día a día.

Sabemos que los días previos a iniciar un nuevo reto profesional pueden estar llenos de emoción y dudas. Por ello, queremos brindarte toda la información clave para que tu primer día transcurra sin fricciones:

📍 Dirección de Oficina / Enlace Virtual: [Dirección física con indicaciones de acceso o Enlace de Teams/Zoom]
🕒 Horario de Bienvenida: [Hora, ej. 9:00 AM CST]
👔 Vestimenta Recomendada: [Ej. Business Casual / Relajado]
🚗 Estacionamiento / Accesos: [Detalles sobre estacionamiento o credenciales en recepción]

¿Qué pasará durante tu primer día?
Por la mañana, tendrás una sesión de inducción cultural con el equipo de Capital Humano para conocer nuestra historia y valores. Posteriormente, te reunirás con tu líder de equipo y con tu "Buddy" (un compañero asignado para acompañarte en tu adaptación social).

Tu equipo de cómputo y accesos corporativos ya están listos y configurados para ti. Si tienes alguna duda previa, puedes responder a este correo o contactarme vía WhatsApp al [Número de Teléfono].

¡Nos vemos muy pronto!

Atentamente,
[Nombre del Responsable de RRHH]
[Puesto]
[Nombre de Empresa]`;

  const relatedLinks = [
    { label: 'Inducción Corporativa', href: '/etapas/induccion-corporativa/', icon: '🏢' },
    { label: 'Buddy Program', href: '/etapas/buddy-program/', icon: '🤝' },
    { label: 'Onboarding Digital', href: '/modalidades/onboarding-digital/', icon: '📱' },
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' }
  ];

  const faqs = [
    {
      q: '¿Qué es exactamente el pre-onboarding y cuándo inicia?',
      a: 'El pre-onboarding es la primera fase del proceso de inducción de personal. Inicia formalmente en el instante en que el candidato acepta la oferta laboral por escrito y concluye el día previo a su incorporación oficial (Día Cero). Se centra en la preparación de herramientas, contratos y en mantener una comunicación constante para mitigar el arrepentimiento del candidato.'
    },
    {
      q: '¿Cómo mitiga el pre-onboarding la deserción temprana?',
      a: 'El periodo transcurrido entre la oferta y el primer día laboral suele ser de alta incertidumbre. Si la empresa corta la comunicación, el colaborador puede dudar de su decisión o aceptar ofertas de la competencia. Mantener contacto formal, enviar detalles logísticos y mandar un correo de bienvenida cálido refuerza la marca empleadora y consolida su compromiso emocional.'
    },
    {
      q: '¿Qué áreas deben intervenir obligatoriamente en el pre-onboarding?',
      a: 'Es un proceso multifuncional que involucra a tres áreas clave: Capital Humano (gestión de contratos, recopilación de documentos de identidad e IMSS), Tecnologías de la Información (aprovisionamiento de computadoras, cuentas de correo y contraseñas de red) y el Líder Directo (diseño de la agenda de la primera semana y selección de los objetivos iniciales).'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Etapa 1 del Onboarding</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Pre-Onboarding: Conectando antes del Día Uno</h1>
          <p>
            Domina la fase logística y de vinculación emocional previa al ingreso. Garantiza que equipos, contratos y accesos de red estén listos mientras erradicas la incertidumbre del nuevo colaborador.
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
            
            <h2>La Importancia Estratégica del Pre-Onboarding en México</h2>
            <p>
              El periodo de tiempo que transcurre desde que un candidato seleccionado firma su carta de aceptación de oferta hasta que se presenta físicamente (o de forma remota) en su primer día de trabajo representa una ventana de tiempo sumamente vulnerable para las empresas mexicanas. En el argot de Recursos Humanos, este intervalo suele ser la cuna del llamado <em>candidate ghosting</em> (cuando el colaborador simplemente no se presenta a trabajar en la fecha pactada) o del arrepentimiento temprano.
            </p>
            <p>
              Un proceso estructurado de <strong>pre-onboarding</strong> no se reduce simplemente a un seguimiento de correo burocrático; es una estrategia integral de fidelización e inmersión anticipada. Durante estas semanas o días, el nuevo ingreso experimenta altos niveles de ansiedad y expectativas sobre la cultura real de la empresa que lo ha contratado. Si la organización mantiene un silencio absoluto, el colaborador puede percibir desinterés o falta de profesionalismo, lo cual debilita notablemente el <em>employer branding</em> corporativo.
            </p>
            <p>
              Por el contrario, cuando la empresa aprovecha este tiempo para avanzar en la recopilación de documentos, coordinar con el departamento de TI el equipamiento tecnológico y enviar una bienvenida cálida y detallada, el colaborador inicia su primer día con la firme convicción de que ha tomado la decisión profesional correcta.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "El pre-onboarding transforma el periodo de silencio administrativo en un canal de conexión humana y de eficiencia operativa. Su objetivo primordial es que el nuevo ingreso empiece a sentirse parte de la empresa mucho antes de encender su computadora de trabajo por primera vez."
            </blockquote>

            <h2>Las Tres Dimensiones del Pre-Onboarding Exitoso</h2>
            <p>
              Para planificar y sistematizar esta etapa con éxito, los especialistas en gestión del talento analizan el pre-onboarding a través de tres dimensiones operativas:
            </p>
            
            <h3>1. La Dimensión Administrativa y Contractual</h3>
            <p>
              Una de las quejas más recurrentes de los nuevos ingresos es pasar la totalidad de su primer día firmando decenas de páginas de contratos, reglamentos internos y llenando formatos de datos a mano. La recomendación metodológica actual consiste en digitalizar y anticipar estos trámites. 
            </p>
            <p>
              A través de plataformas seguras, Capital Humano puede recabar la documentación obligatoria según la legislación laboral mexicana (constancia de situación fiscal RFC, número de seguridad social IMSS, CURP, comprobante de domicilio e identificaciones oficiales) con días de antelación. Esto no solo agiliza el trabajo del equipo de nóminas, sino que permite que el primer día del colaborador sea de integración social y aprendizaje estratégico, en lugar de ser un maratón de papeleo y burocracia.
            </p>

            <h3>2. La Dimensión Tecnológica y Logística (Provisionamiento de TI)</h3>
            <p>
              La falta de herramientas el primer día es una de las fallas más comunes y graves en la inducción de personal. Si un ingeniero de sistemas, un analista financiero o un directivo de operaciones llega en su fecha de inicio y no cuenta con una computadora asignada, credenciales de correo electrónico, claves de acceso a las bases de datos de la empresa o un lugar físico adecuado para sentarse, se emite un mensaje implícito devastador: <em>"No estábamos listos para ti y tu tiempo no es valioso."</em>
            </p>
            <p>
              Un flujo de pre-onboarding sólido exige una integración automática entre la plataforma de Capital Humano y el departamento de TI para detonar de inmediato el aprovisionamiento de herramientas. La computadora debe estar plenamente configurada con el software requerido, el correo electrónico institucional ya creado y los accesos de red y seguridad previamente testeados.
            </p>

            <h3>3. La Dimensión Emocional y de Socialización</h3>
            <p>
              Consiste en las acciones diseñadas para que el nuevo ingreso se sienta esperado y valorado por su equipo de trabajo. El simple hecho de recibir un correo personalizado de bienvenida detallando qué esperar de su primera semana, a qué hora presentarse, cuál es el código de vestimenta del lugar de trabajo y dónde estacionar su auto, reduce drásticamente el estrés y la incertidumbre. En algunas corporaciones globales, esto incluye el envío de un <em>"Welcome Pack"</em> o kit de bienvenida (termo, agenda corporativa, playera, stickers de la marca) a la dirección particular del colaborador dos días antes de su incorporación.
            </p>

            <h2>Matriz de Responsabilidades del Pre-Onboarding</h2>
            <p>
              El pre-onboarding es un esfuerzo de equipo que requiere la sincronía de múltiples áreas. A continuación se presenta un checklist técnico y su distribución de responsabilidades en la organización:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Área Responsable</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Acción Crítica</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Plazo Límite (SLA)</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold' }}>Evidencia / Entregable</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Capital Humano</td>
                    <td style={{ padding: '1rem' }}>Recopilación y validación de expediente de contratación (IMSS, RFC, etc.).</td>
                    <td style={{ padding: '1rem' }}>7 días antes del ingreso.</td>
                    <td style={{ padding: '1rem' }}>Expediente digital completo.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Capital Humano</td>
                    <td style={{ padding: '1rem' }}>Envío del correo de bienvenida y kit digital de orientación de la compañía.</td>
                    <td style={{ padding: '1rem' }}>5 días antes del ingreso.</td>
                    <td style={{ padding: '1rem' }}>Correo enviado y confirmado.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Tecnologías de la Información (TI)</td>
                    <td style={{ padding: '1rem' }}>Aprovisionamiento de hardware, creación de cuentas de correo y accesos VPN/LMS.</td>
                    <td style={{ padding: '1rem' }}>3 días antes del ingreso.</td>
                    <td style={{ padding: '1rem' }}>Ticket de TI marcado como resuelto.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Líder de Equipo</td>
                    <td style={{ padding: '1rem' }}>Selección del "Buddy" (mentor) y envío de agenda detallada de su primera semana.</td>
                    <td style={{ padding: '1rem' }}>3 días antes del ingreso.</td>
                    <td style={{ padding: '1rem' }}>Calendario de primera semana agendado.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Administración / Logística</td>
                    <td style={{ padding: '1rem' }}>Preparación de espacio físico de trabajo o envío de kit físico a domicilio si es remoto.</td>
                    <td style={{ padding: '1rem' }}>2 días antes del ingreso.</td>
                    <td style={{ padding: '1rem' }}>Confirmación de entrega de mensajería.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Plantilla de Correo de Bienvenida para Pre-Onboarding</h2>
            <p>
              A continuación, compartimos una de las herramientas más sencillas y potentes de implementar de manera inmediata para los líderes de Recursos Humanos. Este correo electrónico equilibra la formalidad organizativa con la calidez humana que caracteriza a los mejores programas de integración de talento:
            </p>

            <div style={{ background: 'var(--bg-soft)', borderLeft: '4px solid var(--secondary)', padding: '2rem', borderRadius: 'var(--radius-sm)', margin: '2rem 0', fontFamily: 'monospace', whiteSpace: 'pre-wrap', fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
              {emailTemplateHR}
            </div>

            <ExpertCallout variant="inline" />

            <h2>Pre-Onboarding y su Impacto en el Cumplimiento Legal</h2>
            <p>
              Aunque el pre-onboarding posee un enfoque marcadamente relacional y organizativo, tiene repercusiones legales sustanciales ante la legislación laboral de México. Uno de los errores administrativos más severos de las organizaciones es permitir que un colaborador inicie formalmente sus funciones o capacitaciones sin haber concretado la firma del contrato individual de trabajo.
            </p>
            <p>
              El artículo 20 de la <strong>Ley Federal del Trabajo (LFT)</strong> establece la presunción de la existencia de la relación de trabajo entre el que presta un servicio y el que lo recibe. Disponer de una fase de pre-onboarding rigurosa le permite a la compañía blindarse jurídicamente al asegurar que el contrato individual de trabajo sea revisado, firmado y formalizado antes del primer minuto en el que el colaborador ejerza sus tareas laborales oficiales.
            </p>
            <p>
              Asimismo, la correcta integración y comunicación de las medidas sanitarias, políticas internas de prevención de riesgos o lineamientos del reglamento interior de trabajo durante esta etapa inicial son una prueba fundamental en caso de auditorías del trabajo por parte de la STPS (Secretaría del Trabajo y Previsión Social).
            </p>

            <p style={{ marginTop: '2rem' }}>
              En suma, diseñar e implementar un estándar riguroso de pre-onboarding dota a las áreas de Recursos Humanos de una estructura operativa altamente eficiente, reduce de inmediato la tasa de deserción del talento recién contratado y establece una base de confianza que perdurará a lo largo de todo el ciclo de vida del colaborador en la organización.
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
      <FAQSection faqs={faqs} schemaId="pre-onboarding-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora las Siguientes Etapas del Proceso" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
