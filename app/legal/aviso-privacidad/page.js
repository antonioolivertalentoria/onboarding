import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Aviso de Privacidad Integral | Talentoría',
  description: 'Consulta nuestro Aviso de Privacidad Integral conforme a la LFPDPPP. Conoce cómo protegemos y tratamos tus datos personales en México.',
  alternates: { canonical: 'https://guiaonboarding.com/legal/aviso-privacidad/' },
  openGraph: { url: 'https://guiaonboarding.com/legal/aviso-privacidad/' },
};

export default function AvisoPrivacidad() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Legal' },
    { label: 'Aviso de Privacidad' }
  ];

  const relatedLinks = [
    { label: 'Inicio del Portal', href: '/', icon: '🏠' },
    { label: 'Herramientas de Onboarding', href: '/herramientas/', icon: '🧮' },
    { label: 'Estrategias por Sector', href: '/industrias/', icon: '🏭' },
    { label: 'Objetivos de Negocio', href: '/objetivos/', icon: '🎯' }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" style={{ padding: '6rem 0 4rem' }}>
        <div className="container">
          <span className="hero-badge">⚖️ Cumplimiento Legal</span>
          <h1 style={{ color: '#fff', lineHeight: '1.15', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Aviso de Privacidad Integral
          </h1>
          <p style={{ fontSize: '1.1rem', maxWidth: '700px', marginBottom: '1.5rem' }}>
            En cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), garantizamos la confidencialidad, seguridad e integridad del tratamiento de su información.
          </p>
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </section>

      {/* PRIVACY POLICY CONTENT */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ maxWidth: '850px', margin: '0 auto', color: 'var(--text-muted)' }}>
            
            <p style={{ fontStyle: 'italic', marginBottom: '2.5rem' }}>
              Última actualización: 1 de junio de 2026.
            </p>

            <p>
              El presente <strong>Aviso de Privacidad Integral</strong> (en lo sucesivo, el "Aviso") se pone a disposición de todos los usuarios, clientes, candidatos, colaboradores y visitantes (en adelante, el "Titular" o los "Titulares") del portal de recursos informativos de onboarding <strong>https://guiaonboarding.com</strong> (en adelante, el "Portal"), el cual es operado con el respaldo metodológico de <strong>Talentoría</strong> (en lo sucesivo, el "Responsable").
            </p>
            <p>
              El Responsable señala como domicilio legal para oír y recibir todo tipo de notificaciones relacionadas con este Aviso el ubicado en la Ciudad de México, República Mexicana. Nos comprometemos de manera formal a que el tratamiento de sus datos personales se realice con estricto apego a los principios de licitud, consentimiento, información, calidad, finalidad, lealtad, proporcionalidad y responsabilidad consagrados en la <strong>Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)</strong>, su Reglamento y los Lineamientos del Aviso de Privacidad vigentes en México.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left', fontSize: '1.6rem', marginTop: '2.5rem' }}>
              1. Datos personales que se recaban y someten a tratamiento
            </h2>
            <p>
              Para cumplir con las finalidades descritas en el presente Aviso, el Responsable podrá recabar de manera directa, a través del uso de formularios de contacto web en línea, calculadoras interactivas de recursos humanos, generadores de planes de inducción client-side, suscripciones a boletines informativos, o por correo electrónico, las siguientes categorías de datos personales de los Titulares:
            </p>
            <ul style={{ margin: '1rem 0 2rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li><strong>Datos de Identificación y Contacto:</strong> Nombre completo, dirección de correo electrónico institucional o personal, número telefónico (local o móvil), nombre de la empresa u organización para la cual labora, cargo o puesto ocupado, y ciudad o estado de residencia.</li>
              <li><strong>Datos Operativos y de Capital Humano:</strong> Información relativa al tamaño de la plantilla laboral, sector industrial de pertenencia, tasas estimadas de rotación de personal, costos promedio de contratación de su empresa y necesidades específicas de consultoría (estos datos se ingresan de forma voluntaria en nuestras calculadoras y generadores interactivos).</li>
              <li><strong>Datos Tecnológicos y de Navegación:</strong> Dirección IP, tipo de navegador de internet utilizado, sistema operativo, idioma, páginas web visitadas dentro del Portal y la duración de la sesión (recabados mediante cookies y tecnologías de seguimiento analítico).</li>
            </ul>
            <p>
              <strong>Nota sobre Datos Personales Sensibles:</strong> El Responsable bajo ninguna circunstancia solicitará de forma directa ni someterá a tratamiento datos personales catalogados como sensibles por la LFPDPPP (tales como origen étnico, estado de salud presente o futuro, información genética, creencias religiosas, filosóficas o morales, afiliación sindical, opiniones políticas o preferencia sexual). Le pedimos abstenerse de incluir dicha información en los campos libres de nuestros formularios de contacto.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left', fontSize: '1.6rem', marginTop: '2.5rem' }}>
              2. Finalidades primarias y secundarias del tratamiento de datos
            </h2>
            <p>
              Los datos personales recabados por el Responsable serán utilizados estrictamente para las finalidades que dan origen y son necesarias para la relación jurídica entre el Titular y el Responsable:
            </p>
            
            <h3 style={{ color: 'var(--primary-light)', fontSize: '1.2rem', marginTop: '1.5rem' }}>A. Finalidades Primarias:</h3>
            <ul style={{ margin: '1rem 0 1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li>Atender, procesar y responder de manera oportuna a las solicitudes de contacto, dudas metodológicas, presupuestos o asesorías en onboarding enviadas por los Titulares a través de nuestros formularios web.</li>
              <li>Proveer las plantillas y los resultados generados de manera automatizada por el Generador de Plan de Onboarding y las calculadoras financieras del Portal de forma personalizada a su correo electrónico.</li>
              <li>Brindar el soporte técnico y resolver dudas operativas sobre el uso del Portal y sus herramientas de inducción de personal.</li>
              <li>Garantizar la seguridad e integridad del Portal mediante la prevención de accesos no autorizados o actividades maliciosas.</li>
            </ul>

            <h3 style={{ color: 'var(--primary-light)', fontSize: '1.2rem', marginTop: '1.5rem' }}>B. Finalidades Secundarias:</h3>
            <p>
              De manera adicional, el Responsable podrá tratar sus datos personales para finalidades que no son indispensables para la relación jurídica primaria, pero que resultan de gran valor para mejorar su experiencia:
            </p>
            <ul style={{ margin: '1rem 0 1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li>Enviar boletines informativos (newsletters), artículos de investigación en psicología del trabajo, tendencias de Capital Humano en México y actualizaciones metodológicas del Portal.</li>
              <li>Hacer llegar ofertas comerciales, invitaciones a webinars educativos, talleres de capacitación sobre el Buddy Program o la NOM-035, y promociones de servicios de consultoría especializada provistos por **Talentoría**.</li>
              <li>Realizar encuestas rápidas de satisfacción, estudios internos de mercado y análisis estadísticos para evaluar la calidad de los contenidos e interfaces del Portal.</li>
            </ul>
            <p>
              En caso de que el Titular no desee que sus datos personales sean tratados para las finalidades secundarias descritas, podrá manifestar su negativa en cualquier momento mediante el envío de un correo electrónico a la dirección oficial de atención indicada en la Sección 4 del presente Aviso.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left', fontSize: '1.6rem', marginTop: '2.5rem' }}>
              3. Limitación de Uso y Transferencia de Datos Personales
            </h2>
            <p>
              El Responsable se obliga formalmente a no transferir, compartir ni divulgar sus datos personales a terceras personas físicas o morales, nacionales o extranjeras, sin su consentimiento previo y por escrito, salvo en las excepciones expresamente previstas por el Artículo 37 de la LFPDPPP, las cuales incluyen transferencias necesarias para cumplir con obligaciones legales ante autoridades judiciales o del trabajo correspondientes.
            </p>
            <p>
              Asimismo, sus datos personales podrán ser compartidos con empresas controladoras, subsidiarias o filiales bajo el control del Responsable (específicamente con la firma consultora <strong>Talentoría</strong>), las cuales operan bajo las mismas políticas, códigos éticos y procesos de confidencialidad y protección de datos que rigen al Responsable.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left', fontSize: '1.6rem', marginTop: '2.5rem' }}>
              4. Medios para Ejercer los Derechos ARCO y Revocación del Consentimiento
            </h2>
            <p>
              El Titular goza en todo momento del derecho constitucional de solicitar al Responsable el <strong>Acceso</strong> a sus datos personales; la <strong>Rectificación</strong> de los mismos en caso de que sean inexactos o desactualizados; la <strong>Cancelación</strong> definitiva de sus bases de datos cuando considere que no están siendo tratados conforme a la ley; o la <strong>Oposición</strong> al tratamiento de sus datos para finalidades específicas. Estos derechos son conocidos en la República Mexicana como los <strong>Derechos ARCO</strong>.
            </p>
            <p>
              Para ejercer cualquiera de sus Derechos ARCO, o para revocar el consentimiento previamente otorgado para el tratamiento de su información personal, el Titular deberá enviar una solicitud formal por escrito al correo electrónico oficial:
            </p>
            <p style={{ textAlign: 'center', margin: '2rem 0', fontWeight: '700', fontSize: '1.2rem', color: 'var(--secondary)' }}>
              contacto@talentoria.com
            </p>
            <p>
              De conformidad con lo dispuesto por el Artículo 29 de la LFPDPPP, la solicitud de Derechos ARCO deberá contener y acompañarse de los siguientes requisitos mínimos:
            </p>
            <ul style={{ margin: '1rem 0 2rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li>Nombre completo del Titular y su dirección de correo electrónico o domicilio físico para comunicarle la respuesta.</li>
              <li>Los documentos oficiales que acrediten fehacientemente su identidad (copia digitalizada de INE, Pasaporte vigente o Cédula Profesional) o, en su caso, la representación legal con el poder notarial correspondiente.</li>
              <li>La descripción clara, precisa y detallada de los datos personales respecto de los cuales se busca ejercer alguno de los Derechos ARCO.</li>
              <li>Cualquier otro elemento, documento o captura de pantalla que facilite la localización de los datos personales en los sistemas del Responsable.</li>
            </ul>
            <p>
              Una vez recibida la solicitud en los términos indicados, el Responsable emitirá una respuesta oficial en un plazo máximo de 20 (veinte) días hábiles, contados a partir de la fecha de recepción. Si la solicitud resulta procedente, se hará efectiva dentro de los 15 (quince) días hábiles siguientes a la fecha en que se comunique la respuesta.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left', fontSize: '1.6rem', marginTop: '2.5rem' }}>
              5. Uso de Cookies y Tecnologías de Seguimiento Analítico
            </h2>
            <p>
              Le informamos que el Portal utiliza cookies, web beacons y otras tecnologías de seguimiento técnico y analítico. Las cookies son pequeños archivos de texto que se almacenan en el disco duro de su dispositivo al navegar por páginas web. Estas tecnologías permiten al Responsable recordar sus preferencias de navegación, recopilar datos estadísticos anónimos sobre las páginas visitadas, analizar los picos de tráfico en las herramientas interactivas y ofrecerle contenidos de mayor valor estratégico y personalizado.
            </p>
            <p>
              Las cookies técnicas son indispensables para el correcto funcionamiento de las calculadoras y del Generador de Plan de Onboarding client-side del Portal, garantizando que su información temporal no se pierda durante la sesión. El Titular puede deshabilitar, bloquear o eliminar las cookies en cualquier momento a través de la sección de configuración de seguridad de su navegador de internet (Chrome, Edge, Firefox, Safari). Sin embargo, le advertimos que deshabilitar ciertas cookies técnicas puede limitar la funcionalidad interactiva de algunas secciones del Portal.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left', fontSize: '1.6rem', marginTop: '2.5rem' }}>
              6. Medidas de Seguridad y Protección de la Información
            </h2>
            <p>
              Para garantizar que los datos personales recabados sean tratados bajo los más altos estándares de confidencialidad y seguridad, el Responsable ha implementado estrictas medidas de seguridad administrativas, técnicas e informáticas. 
            </p>
            <p>
              Toda la información capturada en el Portal viaja a través de canales de comunicación encriptados mediante protocolos de seguridad SSL/TLS de alta gama, y se almacena en servidores seguros protegidos por firewalls de última generación. Los accesos internos a las bases de datos de contacto están limitados rigurosamente bajo la política de "mínimo privilegio necesario" únicamente a aquellos colaboradores autorizados de Capital Humano del Responsable que requieran utilizar los datos para atender sus solicitudes, quienes están sujetos a firmar estrictos contratos de confidencialidad y códigos éticos de conducta.
            </p>

            <h2 style={{ color: 'var(--primary)', textAlign: 'left', fontSize: '1.6rem', marginTop: '2.5rem' }}>
              7. Modificaciones y Actualizaciones al Aviso de Privacidad
            </h2>
            <p>
              El presente Aviso de Privacidad Integral podrá sufrir modificaciones, adecuaciones de redacción o actualizaciones reglamentarias en cualquier momento, derivadas de nuevos requerimientos legales del Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales (INAI), de reformas a la LFPDPPP, de cambios operativos en los servicios de consultoría o de la adición de nuevas herramientas interactivas de Capital Humano en el Portal.
            </p>
            <p>
              Cualquier cambio realizado a este Aviso será publicado de manera inmediata y transparente en esta misma sección del Portal, indicando la fecha de la última actualización en la parte superior. Le recomendamos revisar este documento de manera periódica para mantenerse informado sobre cómo protegemos y tratamos su información personal conforme a la ley.
            </p>

            <p style={{ marginTop: '3rem', textAlign: 'center', fontWeight: '500' }}>
              Al navegar por el Portal, hacer uso de sus calculadoras interactivas y enviar información personal a través de sus formularios, el Titular consiente de manera tácita que sus datos personales sean tratados de acuerdo con los términos y condiciones estipulados en este Aviso de Privacidad Integral.
            </p>

          </div>
        </div>
      </section>

      {/* RELATED LINKS */}
      <section className="section section-alt" style={{ padding: '4rem 0' }}>
        <div className="container">
          <RelatedLinks title="Estructura del Portal de Onboarding" links={relatedLinks} />
        </div>
      </section>
    </>
  );
}
