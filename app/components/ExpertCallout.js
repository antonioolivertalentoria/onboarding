export default function ExpertCallout({ variant = 'inline' }) {
  if (variant === 'banner') {
    return (
      <div className="expert-banner">
        <div className="expert-content">
          <h3>¿Necesita un programa de onboarding profesional y certificado?</h3>
          <p>
            El equipo consultor de <strong>Talentoría</strong> diseña programas de inducción a la medida: manuales de bienvenida, onboarding digital, buddy programs estructurados y auditorías de procesos de integración con más de 10 años de experiencia en el mercado mexicano.
          </p>
        </div>
        <div className="expert-cta">
          <a
            href="https://talentoria.com/onboarding/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent"
          >
            Conocer Servicio Profesional
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="expert-callout">
      <span className="expert-callout-icon">💼</span>
      <div className="expert-callout-body">
        <p>
          <strong>¿Requiere implementación formal?</strong> Las herramientas de este portal son excelentes para diagnósticos preliminares. Para un programa certificado con evidencias documentadas y acompañamiento estratégico, el equipo de{' '}
          <a href="https://talentoria.com/onboarding/" target="_blank" rel="noopener noreferrer">
            Talentoría
          </a>{' '}
          realiza implementaciones adaptadas a cada sector y tamaño de empresa.
        </p>
      </div>
    </div>
  );
}
