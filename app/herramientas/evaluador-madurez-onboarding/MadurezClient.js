'use client';
import { useState } from 'react';

export default function MadurezClient() {
  const [answers, setAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    {
      id: 'q1',
      title: '1. Logística y Pre-Onboarding',
      desc: '¿Cómo gestionan el periodo previo al primer día del colaborador (desde la oferta firmada)?',
      options: [
        { val: '0', text: 'Improvisado: Preparamos su espacio o hardware el mismo día que ingresa, o después.' },
        { val: '1', text: 'Básico: Le avisamos al equipo directo y le enviamos la fecha de inicio por correo.' },
        { val: '2', text: 'Estructurado: Solicitamos hardware con anticipación y preparamos sus accesos básicos de TI.' },
        { val: '3', text: 'Estratégico: Enviamos kit de bienvenida físico o virtual, confirmamos hardware entregado y programamos accesos listos para el Día 1.' }
      ]
    },
    {
      id: 'q2',
      title: '2. Experiencia del Primer Día',
      desc: '¿Cómo transcurre el Día 1 del nuevo colaborador?',
      options: [
        { val: '0', text: 'Pasivo: Pasa horas leyendo reglamentos estáticos o esperando que TI configure su computadora.' },
        { val: '1', text: 'Tradicional: Sesión administrativa formal de RH con papeleo y presentación superficial del equipo.' },
        { val: '2', text: 'Interactivo: Almuerzo grupal o café virtual de integración, recorrido de oficina, y plática de cultura empresarial.' },
        { val: '3', text: 'Excepcional: Recibimiento premium, agenda de inmersión social guiada sin saturación, y asignación de Buddy.' }
      ]
    },
    {
      id: 'q3',
      title: '3. Acompañamiento Social (Buddy Program)',
      desc: '¿Tienen establecido un sistema de mentoría entre compañeros?',
      options: [
        { val: '0', text: 'Inexistente: No hay mentoría; el nuevo ingreso debe resolver sus dudas como pueda.' },
        { val: '1', text: 'Informal: Le pedimos al colaborador más cercano que "le eche un ojo" si tiene dudas.' },
        { val: '2', text: 'Estructurado Básico: Asignamos formalmente un compañero, pero sin entrenamiento ni lineamientos claros.' },
        { val: '3', text: 'Estratégico Certificado: Buddy Program formalizado, mentores entrenados en liderazgo y plan guiado por 30-90 días.' }
      ]
    },
    {
      id: 'q4',
      title: '4. Capacitación Técnica y del Rol',
      desc: '¿De qué manera asimila el colaborador las funciones específicas de su puesto?',
      options: [
        { val: '0', text: 'Empírico: Observando a sus compañeros y resolviendo problemas sobre la marcha.' },
        { val: '1', text: 'Básico: Leyendo carpetas de información desactualizada con explicaciones esporádicas del jefe.' },
        { val: '2', text: 'Estructurado: Plan de capacitación técnica de una o dos semanas guiado por su supervisor directo.' },
        { val: '3', text: 'Estratégico: Roadmap claro de 30-90 días, sesiones programadas de shadowing técnico, y KPIs de aprendizaje.' }
      ]
    },
    {
      id: 'q5',
      title: '5. Medición y Feedback',
      desc: '¿Cómo evalúan la calidad del onboarding y la experiencia del nuevo ingreso?',
      options: [
        { val: '0', text: 'No medimos: Si el empleado no renuncia en su periodo de prueba, asumimos que todo salió bien.' },
        { val: '1', text: 'Informal: El líder directo le pregunta cómo se siente en charlas informales.' },
        { val: '2', text: 'Básico: Recursos Humanos aplica una encuesta de satisfacción general al finalizar el primer mes.' },
        { val: '3', text: 'Estratégico Integral: Encuestas de pulso automatizadas (Día 1, Semana 1, Día 30 y 90), cruzadas con tasas de rotación y ROI.' }
      ]
    }
  ];

  const handleSelect = (qId, val) => {
    setAnswers(prev => ({
      ...prev,
      [qId]: val
    }));
  };

  const getScore = () => {
    return Object.values(answers).reduce((acc, curr) => acc + (parseInt(curr) || 0), 0);
  };

  const getMaturityLevel = (score) => {
    if (score <= 4) {
      return {
        level: 'Nivel 1: Inicial / Improvisado',
        color: '#d9534f',
        desc: 'La integración es meramente reactiva e informal. El colaborador experimenta altos niveles de estrés e incertidumbre. Existe una fuga financiera constante por rotación temprana y un riesgo elevado de incumplimiento de la NOM-035 de la STPS.',
        action: 'Urgente estructurar un plan de onboarding básico de 30 días, definir roles con claridad, e implementar checklists operativos básicos.'
      };
    } else if (score <= 8) {
      return {
        level: 'Nivel 2: Estructurado Básico',
        color: '#f59e0b',
        desc: 'Existen procesos administrativos definidos y buenas intenciones, pero el onboarding carece de un enfoque centrado en las personas y de acompañamiento social sistemático. La integración cultural y técnica sigue dependiendo del líder de turno.',
        action: 'Formalizar el Buddy Program (compañero guía) para brindar soporte emocional, y estructurar roadmaps de entrenamiento semanales por departamento.'
      };
    } else if (score <= 12) {
      return {
        level: 'Nivel 3: Optimizado y Metodológico',
        color: 'var(--secondary)',
        desc: 'Tu empresa cuenta con un proceso de inducción sólido, consistente y valorado por el personal. Los colaboradores logran la autonomía con relativa rapidez, pero aún existen áreas de oportunidad en la digitalización, medición sistemática del ROI, y alineación estratégica profunda.',
        action: 'Digitalizar los manuales de bienvenida, implementar encuestas de pulso automatizadas en puntos críticos y certificar a tus mentores internos.'
      };
    } else {
      return {
        level: 'Nivel 4: Estratégico y de Clase Mundial',
        color: '#2ec4b6',
        desc: '¡Felicidades! El onboarding es considerado un pilar competitivo fundamental y una extensión directa de su marca empleadora. La rotación temprana es mínima, la productividad es óptima desde las primeras semanas, y cumplen de forma ejemplar con los entornos favorables de la NOM-035.',
        action: 'Mantener la innovación integrando herramientas de Inteligencia Artificial para el onboarding adaptativo y compartir sus mejores prácticas como un caso de éxito comercial.'
      };
    }
  };

  const score = getScore();
  const maturity = getMaturityLevel(score);
  const isComplete = Object.values(answers).every(v => v !== '');

  const handleReset = () => {
    setAnswers({ q1: '', q2: '', q3: '', q4: '', q5: '' });
    setSubmitted(false);
  };

  return (
    <div className="tool-grid" id="evaluador">
      {/* QUESTIONS PANEL */}
      <div className="tool-control-card" style={{ gridColumn: submitted ? '1 / span 2' : 'auto' }}>
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Test de Madurez (5 Preguntas)
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Diagnóstico de Procesos
        </h3>

        {!submitted ? (
          <div>
            {questions.map((q) => (
              <div key={q.id} style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.5rem' }}>
                <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '1.05rem' }}>{q.title}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '1rem' }}>{q.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {q.options.map((opt) => {
                    const isSelected = answers[q.id] === opt.val;
                    return (
                      <label
                        key={opt.val}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.75rem',
                          padding: '0.85rem 1rem',
                          border: `1px solid ${isSelected ? 'var(--secondary)' : 'var(--border-light)'}`,
                          background: isSelected ? 'rgba(224,90,71,0.03)' : 'white',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          transition: 'var(--transition)'
                        }}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={isSelected}
                          onChange={() => handleSelect(q.id, opt.val)}
                          style={{ marginTop: '0.35rem', accentColor: 'var(--secondary)' }}
                        />
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.4' }}>{opt.text}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}

            <button
              className="btn btn-primary"
              style={{ width: '100%', cursor: isComplete ? 'pointer' : 'not-allowed', opacity: isComplete ? 1 : 0.6 }}
              disabled={!isComplete}
              onClick={() => setSubmitted(true)}
            >
              📊 Obtener Resultados del Diagnóstico
            </button>
            {!isComplete && (
              <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '0.75rem', marginBottom: 0 }}>
                *Por favor responde las 5 preguntas para poder procesar tu diagnóstico.
              </p>
            )}
          </div>
        ) : (
          /* DETAILED RESULTS DASHBOARD (FULL WIDTH) */
          <div style={{ padding: '1rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', alignItems: 'center' }}>
              
              {/* RADIAL SCORE CHART GAUGE */}
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: `conic-gradient(${maturity.color} ${(score/15)*360}deg, var(--border-light) 0deg)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  boxShadow: 'var(--shadow-md)'
                }}>
                  <div style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '3.2rem', fontWeight: 900, color: 'var(--primary)', lineHeight: 1 }}>{score}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 600 }}>de 15 puntos</span>
                  </div>
                </div>
                <h4 style={{ marginTop: '1.5rem', fontSize: '1.25rem', color: maturity.color }}>{maturity.level}</h4>
              </div>

              {/* ACTION DIAGNOSTIC PLAN */}
              <div>
                <h3 style={{ marginTop: 0, color: 'var(--primary)' }}>Diagnóstico de tu Programa</h3>
                <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
                  {maturity.desc}
                </p>

                <div style={{
                  background: 'var(--bg-soft)',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: `5px solid ${maturity.color}`,
                  marginTop: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>🛠️ Plan de Acción Recomendado:</h4>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
                    {maturity.action}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button className="btn btn-outline" onClick={handleReset}>
                    🔄 Volver a Evaluar
                  </button>
                  <a href="#contacto" className="btn btn-primary">
                    🚀 Agendar Diagnóstico Formal con Talentoría
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
