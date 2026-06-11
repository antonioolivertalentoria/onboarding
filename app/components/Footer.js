import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo" style={{ color: '#fff' }}>
              Integra<em>Talento</em>
            </Link>
            <p>
              La guía técnica y estratégica más completa de onboarding e inducción de personal en México. Recursos, herramientas interactivas y contenido profundo para profesionales de Recursos Humanos.
            </p>
          </div>
          <div>
            <h4>Etapas</h4>
            <Link href="/etapas/pre-onboarding/">Pre-Onboarding</Link>
            <Link href="/etapas/induccion-corporativa/">Inducción Corporativa</Link>
            <Link href="/etapas/induccion-al-puesto/">Inducción al Puesto</Link>
            <Link href="/etapas/buddy-program/">Buddy Program</Link>
            <Link href="/etapas/evaluacion-periodo-prueba/">Evaluación 90 Días</Link>
            <Link href="/etapas/offboarding/">Offboarding</Link>
          </div>
          <div>
            <h4>Herramientas</h4>
            <Link href="/herramientas/generador-plan-onboarding/">Generador de Plan</Link>
            <Link href="/herramientas/calculadora-costo-rotacion/">Costo de Rotación</Link>
            <Link href="/herramientas/checklist-primer-dia/">Checklist Día 1</Link>
            <Link href="/herramientas/calculadora-roi-onboarding/">ROI del Onboarding</Link>
            <Link href="/herramientas/evaluador-madurez-onboarding/">Madurez Onboarding</Link>
            <Link href="/herramientas/plantilla-correo-bienvenida/">Correo Bienvenida</Link>
          </div>
          <div>
            <h4>Recursos</h4>
            <Link href="/guia-completa/">Guía Completa</Link>
            <Link href="/psicologia-organizacional/">Psicología Organizacional</Link>
            <Link href="/tendencias-2026/">Tendencias 2026</Link>
            <Link href="/modalidades/">Modalidades</Link>
            <Link href="/industrias/">Por Industria</Link>
            <Link href="/objetivos/">Por Objetivo</Link>
            <Link href="/blog/">Blog</Link>
            <Link href="/legal/aviso-privacidad/">Aviso de Privacidad</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} IntegraTalento.com — Todos los derechos reservados.
            Con el respaldo metodológico de{' '}
            <a href="https://talentoria.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--secondary-light)', fontWeight: 600, textDecoration: 'underline' }}>
              Talentoría
            </a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
