'use client';
import { useState } from 'react';

export default function ExClient() {
  const [ratings, setRatings] = useState({
    recruitment: 3,
    preonboarding: 3,
    firstday: 3,
    weekone: 3,
    monthone: 3,
    wellness: 3,
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const phases = [
    {
      id: 'recruitment',
      label: '1. Selección y Candidato',
      desc: 'El proceso de selección fue ágil y claro. Recibí retroalimentación a tiempo y la oferta económica coincidió con las pláticas iniciales.',
    },
    {
      id: 'preonboarding',
      label: '2. Logística de Pre-Onboarding',
      desc: 'Antes del Día 1, la empresa mantuvo comunicación activa, confirmó el envío del hardware y coordinó todos mis accesos de red y TI.',
    },
    {
      id: 'firstday',
      label: '3. Recepción del Primer Día',
      desc: 'Fui esperado formalmente en mi ingreso física o virtualmente. Hubo un recorrido guiado, kit premium y me presentaron formalmente a mi Buddy.',
    },
    {
      id: 'weekone',
      label: '4. Claridad y Expectativas de Rol',
      desc: 'Mi supervisor directo me dio una bienvenida formal y dedicó tiempo exclusivo a definir mis metas de los primeros 30, 60 y 90 días del puesto.',
    },
    {
      id: 'monthone',
      label: '5. Autonomía y One-on-One',
      desc: 'Durante mi primer mes, he tenido reuniones breves semanales de retroalimentación con mi jefe y cuento con los recursos para operar con independencia.',
    },
    {
      id: 'wellness',
      label: '6. Bienestar y Entorno de Trabajo (NOM-035)',
      desc: 'El ambiente laboral fomenta mi bienestar mental, social y físico. La carga laboral es equilibrada y no existe ambigüedad de rol ni estrés excesivo.',
    },
  ];

  const handleRatingChange = (phaseId, val) => {
    setRatings(prev => ({
      ...prev,
      [phaseId]: val,
    }));
  };

  const getPercentage = () => {
    const totalScore = Object.values(ratings).reduce((acc, curr) => acc + curr, 0);
    return Math.round((totalScore / 30) * 100);
  };

  const scorePercent = getPercentage();

  const getFeedback = (percent) => {
    if (percent < 50) {
      return {
        title: '🔴 Diagnóstico EX: Experiencia Crítica / Deficiente',
        color: '#d9534f',
        desc: 'El viaje del colaborador nuevo está plagado de cuellos de botella operativos e incomunicación. Existe una alta desconexión cultural y operativa. Las probabilidades de abandono voluntario antes del día 90 superan el 60%, causando costosas pérdidas financieras.',
        action: 'Urgente realizar un rediseño completo del Journey del Empleado de la mano de expertos. Se requiere auditar los procesos de TI, capacitar a los líderes en bienvenida empática y formalizar los checklists del primer día.',
      };
    } else if (percent < 80) {
      return {
        title: '🟡 Diagnóstico EX: Experiencia Aceptable con Focos Amarillos',
        color: '#f59e0b',
        desc: 'La experiencia del empleado es funcional pero fría. Los trámites administrativos y la entrega de equipos se cumplen, pero falta inmersión emocional, soporte social continuo y retroalimentación constructiva del desempeño del rol.',
        action: 'Estandarizar e institucionalizar el Buddy Program para brindar acompañamiento humano y estructurar evaluaciones de pulso rápidas a la primera semana y primer mes para corregir fallas operativas.',
      };
    } else {
      return {
        title: '🟢 Diagnóstico EX: Experiencia Premium / Clase Mundial',
        color: '#2ec4b6',
        desc: '¡Excelente! Tu empresa sitúa a las personas en el centro de su estrategia organizacional. El colaborador experimenta una bienvenida cálida, una inducción técnica de alto impacto y una alineación total a los entornos favorables exigidos por la ley.',
        action: 'Mantener las buenas prácticas de inducción de talento actuales y documentar sus casos de éxito internos para fortalecer la marca empleadora comercial (employer branding) en la atracción de nuevos candidatos.',
      };
    }
  };

  const feedback = getFeedback(scorePercent);

  const handleCopyReport = () => {
    let report = `=========================================\n`;
    report += `DIAGNÓSTICO DE EXPERIENCIA DEL EMPLEADO (EX)\n`;
    report += `=========================================\n`;
    report += `Calificación General del Diagnóstico: ${scorePercent}%\n`;
    report += `Nivel Obtenido: ${feedback.title}\n\n`;
    report += `CALIFICACIÓN POR ETAPA DEL JOURNEY (Escala 1 a 5):\n`;
    phases.forEach(ph => {
      report += `- ${ph.label}: ${ratings[ph.id]} / 5\n`;
    });
    report += `\nANÁLISIS DE LA EXPERIENCIA:\n${feedback.desc}\n\n`;
    report += `PLAN DE ACCIÓN ESTRATÉGICO:\n${feedback.action}\n\n`;
    report += `Reporte generado por IntegraTalento.com — En alianza metodológica con Talentoría.\n`;
    report += `Digitaliza y audita tu experiencia del empleado de forma profesional en: https://talentoria.com/onboarding/`;

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="tool-grid" id="diagnostico-ex">
      {/* EX RATING FORM */}
      <div className="tool-control-card" style={{ gridColumn: submitted ? '1 / span 2' : 'auto' }}>
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Autodiagnóstico del Journey (EX)
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Evaluación de la Experiencia del Talento
        </h3>

        {!submitted ? (
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '2rem' }}>
              Evalúa de forma objetiva la calidad de los procesos de inducción actuales en tu empresa respondiendo a estas seis dimensiones críticas (Escala de valoración: 1 a 5).
            </p>

            {phases.map((ph) => (
              <div key={ph.id} style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.5rem' }}>
                <h4 style={{ color: 'var(--primary)', marginBottom: '0.35rem', fontSize: '1.05rem' }}>{ph.label}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{ph.desc}</p>
                
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                  {[1, 2, 3, 4, 5].map((val) => {
                    const isSelected = ratings[ph.id] === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => handleRatingChange(ph.id, val)}
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '50%',
                          border: `2px solid ${isSelected ? 'var(--secondary)' : 'var(--border)'}`,
                          background: isSelected ? 'var(--secondary)' : 'white',
                          color: isSelected ? 'white' : 'var(--text-main)',
                          fontSize: '1rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'var(--transition)'
                        }}
                      >
                        {val}
                      </button>
                    );
                  })}
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginLeft: '1rem' }}>
                    {ratings[ph.id] === 1 ? 'Muy deficiente 🔴' : ratings[ph.id] === 5 ? 'Excepcional 🟢' : 'Regular 🟡'}
                  </span>
                </div>
              </div>
            ))}

            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setSubmitted(true)}>
              📊 Generar Diagnóstico Integral de Experiencia
            </button>
          </div>
        ) : (
          /* EX DETAILED RESULTS DASHBOARD (FULL WIDTH) */
          <div style={{ padding: '1rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', alignItems: 'center' }}>
              
              {/* RADIAL SCORE CHART GAUGE */}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  margin: '0 auto',
                  background: `conic-gradient(${feedback.color} ${scorePercent}% , var(--border-light) 0deg)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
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
                    <span style={{ fontSize: '3.2rem', fontWeight: 900, color: 'var(--primary)', lineHeight: 1 }}>{scorePercent}%</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 600 }}>EX Index</span>
                  </div>
                </div>
                <h4 style={{ marginTop: '1.5rem', fontSize: '1.2rem', color: feedback.color }}>{feedback.title}</h4>
              </div>

              {/* ACTION DIAGNOSTIC PLAN */}
              <div>
                <h3 style={{ marginTop: 0 }}>Análisis Estratégico de la Experiencia del Talento</h3>
                <p style={{ fontSize: '1rem', lineHeight: '1.7', color: 'var(--text-muted)' }}>
                  {feedback.desc}
                </p>

                <div style={{
                  background: 'var(--bg-soft)',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: `5px solid ${feedback.color}`,
                  marginTop: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>🛠️ Plan de Acción Recomendado:</h4>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
                    {feedback.action}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button className="btn btn-outline" onClick={handleCopyReport}>
                    {copied ? '✓ ¡Copiado!' : '📋 Copiar Diagnóstico Completo'}
                  </button>
                  <button className="btn btn-secondary" onClick={() => setSubmitted(false)} style={{ background: 'var(--primary-light)', color: 'white' }}>
                    🔄 Volver a Evaluar
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
