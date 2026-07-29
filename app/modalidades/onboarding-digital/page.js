import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';
import ExpertCallout from '../../components/ExpertCallout';

export const metadata = {
  title: 'Onboarding Digital: Automatización e Inducción Interactiva de RRHH',
  description: 'Descubre cómo automatizar tu proceso de bienvenida mediante plataformas de onboarding digital. Optimiza firmas electrónicas, LMS interactivas y cumple con la NOM-151.',
  alternates: { canonical: 'https://guiaonboarding.com/modalidades/onboarding-digital/' },
  openGraph: { url: 'https://guiaonboarding.com/modalidades/onboarding-digital/' },
};

export default function OnboardingDigitalPage() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Modalidades de Onboarding', href: '/modalidades/' },
    { label: 'Onboarding Digital' },
  ];

  const digitalToolsGrid = [
    {
      toolType: 'Plataformas LMS (e.g. TalentLMS, Moodle)',
      role: 'Centralizar los módulos de capacitación interactiva, videos culturales y evaluaciones del puesto.',
      benefit: 'Estandarización del aprendizaje, reportes automatizados de avance y autoaprendizaje flexible.'
    },
    {
      toolType: 'Software de Firma Electrónica (e.g. DocuSign)',
      role: 'Formalizar de forma 100% digital los contratos de trabajo, cartas oferta y reglamentos internos de ética.',
      benefit: 'Erradica el uso de papel, agiliza los tiempos administrativos y cuenta con validez jurídica NOM-151.'
    },
    {
      toolType: 'Sistemas HRIS (e.g. BambooHR, Factorial)',
      role: 'Gestión automatizada del expediente digital del colaborador, asignación automática de checklists y flujos.',
      benefit: 'Elimina el trabajo repetitivo del equipo de RRHH y detona notificaciones preventivas a Sistemas e IT.'
    },
    {
      toolType: 'Bases de Conocimiento (e.g. Notion, Guru)',
      role: 'Glosarios interactivos, directorios de contactos de emergencia, guías paso a paso del ecosistema digital.',
      benefit: 'Fácil consulta asíncrona por parte del colaborador, disminuyendo las dudas redundantes de operación.'
    }
  ];

  const relatedLinks = [
    { label: 'Onboarding Remoto', href: '/modalidades/onboarding-remoto/', icon: '🌐' },
    { label: 'Onboarding Híbrido', href: '/modalidades/onboarding-hibrido/', icon: '🏢' },
    { label: 'Pre-Onboarding', href: '/etapas/pre-onboarding/', icon: '📬' },
    { label: 'Generador de Plan de Onboarding', href: '/herramientas/generador-plan-onboarding/', icon: '📋' }
  ];

  const faqs = [
    {
      q: '¿Qué es exactamente el Onboarding Digital?',
      a: 'Es la modalidad de inducción de personal que aprovecha plataformas de software en la nube, firmas electrónicas, videos grabados y módulos LMS interactivos para automatizar la bienvenida operativa, reduciendo la carga de tareas repetitivas de RRHH y mejorando la retención del talento.'
    },
    {
      q: '¿Qué validez legal poseen los contratos firmados digitalmente en México?',
      a: 'Tienen total validez de conformidad con la Ley Federal del Trabajo (LFT) y el Código de Comercio. Para asegurar su validez jurídica ante tribunales laborales, el software de firma electrónica utilizado debe cumplir estrictamente con la constancia de conservación de datos NOM-151-SCFI-2016.'
    },
    {
      q: '¿Cómo evitar que el onboarding digital se perciba despersonalizado?',
      a: 'Se debe equilibrar la automatización con la interacción humana intencional. Por ejemplo, se recomienda que el primer módulo digital sea un video personalizado de bienvenida grabado por el Director General, programar check-ins semanales en vivo e integrar un programa de Buddy virtual.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <span className="hero-badge">Modalidad Automatizada</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15' }}>Onboarding Digital: Automatización y Escala</h1>
          <p>
            Estandariza e interactúa mediante la tecnología más avanzada de Capital Humano. Optimiza las firmas electrónicas, implementa módulos interactivos LMS de autoaprendizaje y retén talento de forma ágil y eficiente.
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
            
            <h2>La Revolución Tecnológica en la Bienvenida de Personal</h2>
            <p>
              En la era de la transformación digital de los negocios, la automatización e interactividad han dejado de ser herramientas de uso exclusivo de los departamentos de tecnología o marketing para convertirse en el motor de cambio más potente de Recursos Humanos. El <strong>onboarding digital</strong> es la modalidad mediante la cual todo el proceso de integración del nuevo talento se gestiona de manera virtual a través de un ecosistema sincronizado de software, plataformas LMS (Learning Management Systems) e interactividad multimedia en la nube.
            </p>
            <p>
              Para organizaciones en hipercrecimiento (startups, empresas de tecnología, grandes corporativos y firmas multinacionales en México), este modelo de bienvenida tecnológica representa la <strong>única forma viable de escalar</strong> sus flujos de integración. Permite dar la bienvenida a decenas de colaboradores a la semana de manera idéntica, profesional e interactiva con un mínimo margen de error administrativo y sin sobrecargar la agenda diaria del equipo de Capital Humano.
            </p>
            <p>
              Sin embargo, digitalizar el onboarding no consiste en enviar un cúmulo de archivos adjuntos en formato PDF estático por correo electrónico. Un verdadero onboarding digital estratégico utiliza metodologías interactivas y recursos de gamificación para mantener el compromiso emocional del nuevo colaborador, equilibrando la automatización de procesos con la calidez del contacto humano intencional.
            </p>

            <blockquote style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--text-muted)' }}>
              "El onboarding digital no busca deshumanizar la bienvenida de la empresa; busca liberar al equipo de Capital Humano del papeleo repetitivo e ineficiente, permitiéndoles concentrarse en lo más importante: la cultura, las relaciones de confianza y el acompañamiento estratégico del nuevo talento."
            </blockquote>

            <h2>Los 4 Pilares del Ecosistema de Onboarding Digital</h2>
            <p>
              Un programa sólido de inducción digital interactiva se fundamenta metodológicamente en torno a cuatro pilares tecnológicos de Capital Humano:
            </p>

            <h3>1. Firma Electrónica y Expedientes Digitales Autónomos</h3>
            <p>
              Consiste en erradicar por completo las impresiones físicas de papelería administrativa. Mediante el uso de softwares de firma electrónica con validez jurídica nacional, el nuevo ingreso puede revisar y firmar digitalmente su contrato de trabajo, reglamentos interiores de ética, convenios de confidencialidad y actas de seguridad social IMSS desde cualquier dispositivo inteligente.
            </p>

            <h3>2. Microlearning y Gamificación en Plataformas LMS</h3>
            <p>
              En lugar de forzar al colaborador a pasar largas horas leyendo manuales de texto planos y aburridos, la inducción cultural se divide en módulos cortos de autoaprendizaje (<em>microlearning</em>). A través de videos de directivos, infografías interactivas y cuestionarios de preguntas rápidos gamificados con recompensas o insignias digitales, el aprendizaje de políticas internas de la compañía se vuelve sumamente atractivo y dinámico.
            </p>

            <h3>3. Sistemas HRIS y Automatización de Flujos Operativos</h3>
            <p>
              La integración tecnológica es vital. El registro del colaborador en el sistema HRIS (Human Resources Information System) debe detonar de manera automática tickets automáticos para la asignación de hardware con TI, alertas administrativas de nóminas y el envío automatizado de correos de check-in semanales del periodo de prueba.
            </p>

            <h3>4. Asistentes Virtuales e Inteligencia Artificial (Chatbots de RRHH)</h3>
            <p>
              El colaborador nuevo suele tener decenas de dudas cotidianas sencillas. Disponer de un chatbot interno corporativo o una base de conocimiento interactiva de fácil búsqueda por palabras clave le permite al colaborador obtener respuestas rápidas e instantáneas las 24 horas del día (tales como políticas de vacaciones, fechas de nóminas o procesos de viáticos), eliminando el tiempo de espera por parte del equipo administrativo de RRHH.
            </p>

            <h2>El Ecosistema de Herramientas del Onboarding Digital</h2>
            <p>
              Estructurar el tech stack adecuado permite automatizar con total orden operativo. A continuación se presentan las categorías de software clave recomendadas en el mercado corporativo:
            </p>

            <div style={{ overflowX: 'auto', margin: '2.5rem 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)', background: 'var(--bg-soft)' }}>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '30%' }}>Tecnología / Categoría</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '40%' }}>Rol en el Ciclo del Onboarding</th>
                    <th style={{ padding: '1rem', fontWeight: 'bold', width: '30%' }}>Métrica o Beneficio Clave</th>
                  </tr>
                </thead>
                <tbody>
                  {digitalToolsGrid.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '1rem', fontWeight: '600' }}>{row.toolType}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{row.role}</td>
                      <td style={{ padding: '1rem', color: 'var(--secondary)', fontWeight: 'bold' }}>{row.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ExpertCallout variant="inline" />

            <h2>Seguridad de Datos y el Blindaje Legal NOM-151 en México</h2>
            <p>
              Uno de los aspectos más críticos a resolver por los directores de Recursos Humanos al estructurar el onboarding digital es garantizar el absoluto cumplimiento legal de las firmas de contratos digitales y el resguardo seguro de los datos personales.
            </p>
            <p>
              En la República Mexicana, la validez de los documentos firmados de manera digital está respaldada legalmente por la Ley Federal del Trabajo y el Código de Comercio. No obstante, para que un contrato individual de trabajo firmado electrónicamente posea total validez jurídica indiscutible ante tribunales y juicios laborales, se exige obligatoriamente cumplir con la <strong>NOM-151-SCFI-2016</strong>.
            </p>
            <p>
              La NOM-151 regula los requisitos de conservación de mensajes de datos y digitalización de documentos. El software de firma electrónica utilizado debe generar una <strong>constancia de conservación y sellado de tiempo NOM-151</strong>, garantizando que el documento no fue alterado o modificado tras la firma digital de las partes. 
            </p>
            <p>
              Asimismo, en cumplimiento de la <strong>Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)</strong>, la plataforma digital de la empresa debe contar con el aviso de privacidad correspondiente y bases de datos seguras y encriptadas que resguarden los expedientes y constancias médicas de los colaboradores.
            </p>

            <p style={{ marginTop: '2rem' }}>
              En conclusión, diseñar y ejecutar un onboarding digital interactivo y automatizado dota a tu organización de una alta eficiencia de escala, reduce el tiempo administrativo del equipo de Capital Humano, garantiza la seguridad informática de expedientes y consolida una marca empleadora moderna, moderna y plenamente alineada al marco normativo vigente de nuestro país.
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
      <FAQSection faqs={faqs} schemaId="onboarding-digital-faq" />

      {/* RELATED LINKS */}
      <section className="section bg-white">
        <div className="container">
          <RelatedLinks title="Explora las Etapas del Proceso de Onboarding" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
