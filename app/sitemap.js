export const dynamic = 'force-static';

export default async function sitemap() {
  const baseUrl = 'https://integratalento.com';

  const routes = [
    '',
    '/guia-completa/',
    '/psicologia-organizacional/',
    '/tendencias-2026/',
    
    '/etapas/',
    '/etapas/pre-onboarding/',
    '/etapas/induccion-corporativa/',
    '/etapas/induccion-al-puesto/',
    '/etapas/buddy-program/',
    '/etapas/evaluacion-periodo-prueba/',
    '/etapas/offboarding/',

    '/modalidades/',
    '/modalidades/onboarding-remoto/',
    '/modalidades/onboarding-hibrido/',
    '/modalidades/onboarding-presencial/',
    '/modalidades/onboarding-digital/',

    '/industrias/',
    '/industrias/tecnologia/',
    '/industrias/manufactura/',
    '/industrias/financiero/',
    '/industrias/retail/',
    '/industrias/salud/',

    '/objetivos/',
    '/objetivos/reducir-rotacion/',
    '/objetivos/acelerar-productividad/',
    '/objetivos/cultura-organizacional/',
    '/objetivos/cumplimiento-nom-035/',
    '/objetivos/employer-branding/',

    '/herramientas/',
    '/herramientas/generador-plan-onboarding/',
    '/herramientas/calculadora-costo-rotacion/',
    '/herramientas/checklist-primer-dia/',
    '/herramientas/evaluador-madurez-onboarding/',
    '/herramientas/test-clima-bienvenida/',
    '/herramientas/generador-manual-induccion/',
    '/herramientas/calculadora-roi-onboarding/',
    '/herramientas/selector-buddy-ideal/',
    '/herramientas/diagnostico-experiencia-empleado/',
    '/herramientas/plantilla-correo-bienvenida/',

    '/blog/',
    '/blog/diferencia-induccion-onboarding/',
    '/blog/errores-comunes-onboarding/',
    '/blog/roi-induccion-personal/',
    '/blog/onboarding-generacion-z/',
    '/blog/automatizar-onboarding/',
    '/blog/mejores-plataformas-onboarding/',

    '/legal/aviso-privacidad/',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: route.includes('/blog/') || route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route.endsWith('/') && route.split('/').length === 3 ? 0.8 : 0.6,
  }));
}
