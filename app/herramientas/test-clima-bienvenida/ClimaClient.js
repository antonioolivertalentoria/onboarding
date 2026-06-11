'use client';
import { useState } from 'react';

export default function ClimaClient() {
  const [ratings, setRatings] = useState({
    expectations: 3,
    tools: 3,
    leadership: 3,
    social: 3,
    culture: 3,
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const categories = [
    {
      id: 'expectations',
      label: 'Claridad del Puesto y Expectativas',
      desc: 'Tengo claridad absoluta sobre cuáles son mis responsabilidades clave, mis metas a corto plazo y qué espera mi líder de mí.',
    },
    {
      id: 'tools',
      label: 'Logística de TI y Herramientas',
      desc: 'Mis herramientas de trabajo (laptop, accesos, software de oficina, VPN, credenciales) estuvieron listas de forma oportuna para operar.',
    },
    {
      id: 'leadership',
      label: 'Cercanía y Acompañamiento del Líder',
      desc: 'Mi supervisor directo me dio una recepción cálida, agendó sesiones individuales One-on-One y demostró interés en mi proceso de integración.',
    },
    {
      id: 'social',
      label: 'Integración Social (Soporte de Pares)',
      desc: 'Me he sentido bienvenido e integrado socialmente por mis compañeros de equipo, y mi Buddy (o mentores) me han brindado apoyo sin juzgarme.',
    },
    {
      id: 'culture',
      label: 'Orgullo de Pertenencia y Cultura',
      desc: 'Considero que los valores y la filosofía corporativa explicados en la inducción se viven de forma genuina y honesta en el día a día laboral.',
    },
  ];

  const handleRatingChange = (catId, val) => {
    setRatings(prev => ({
      ...prev,
      [catId]: val,
    }));
  };

  const getPercentage = () => {
    const totalScore = Object.values(ratings).reduce((acc, curr) => acc + curr, 0);
    return Math.round((totalScore / 25) * 100);
  };

  const scorePercent = getPercentage();

  const getFeedbackMessage = (percent) => {
    if (percent < 50) {
      return {
        title: '⚠️ Clima de Bienvenida en Riesgo Crítico',
        color: '#d9534f',
        desc: 'El nuevo colaborador experimenta un nivel muy alto de desconexión y frustración. Existe una severa falta de herramientas operativas, nulo soporte social y una peligrosa ambigüedad de rol. El riesgo de renuncia voluntaria en las próximas semanas es inminente.',
        action: 'Intervención inmediata de Recursos Humanos. Se requiere agendar una junta urgente con el colaborador y su líder para resolver cuellos de botella informáticos, redefinir el plan de trabajo y asignar un Buddy de soporte.',
      };
    } else if (percent < 80) {
      return {
        title: '⚡ Clima de Bienvenida Moderado (Áreas de Oportunidad)',
        color: '#f59e0b',
        desc: 'La integración avanza a un ritmo regular, pero se observan fallas o demoras puntuales. Es probable que falten accesos clave a sistemas de software, las expectativas del puesto no estén alineadas por completo o la comunicación informal con el equipo sea limitada.',
        action: 'Revisar la lista de pendientes de TI y agendar una sesión One-on-One formal de 30 minutos entre el supervisor y el colaborador para clarificar sus KPIs y metas semanales antes de finalizar su primer mes.',
      };
    } else {
      return {
        title: '🌟 Clima de Bienvenida Sobresaliente (Integración Exitosa)',
        color: '#2ec4b6',
        desc: '¡Excelente! El colaborador experimenta una inmersión sumamente cálida, estructurada y profesional. Cuenta con todas sus herramientas operativas, se siente respaldado por sus compañeros y percibe un liderazgo cercano y empático.',
        action: 'Mantener el seguimiento estándar establecido en tu plan. Utilizar este caso de éxito interno para replicar las buenas prácticas de inducción y liderazgo en otros departamentos de la organización.',
      };
    }
  };

  const feedback = getFeedbackMessage(scorePercent);

  const handleCopyReport = () => {
    let report = `=========================================\n`;
    report += `REPORTE DE TEST DE CLIMA DE BIENVENIDA\n`;
    report += `=========================================\n`;
    report += `Calificación General de Clima: ${scorePercent}%\n`;
    report += `Estado: ${feedback.title}\n\n`;
    report += `DESGLOSE POR DIMENSIÓN (Escala 1 a 5):\n`;
    categories.forEach(cat => {
      report += `- ${cat.label}: ${ratings[cat.id]} / 5\n`;
    });
    report += `\nDIAGNÓSTICO ESTRATÉGICO:\n${feedback.desc}\n\n`;
    report += `PLAN DE ACCIÓN RECOMENDADO:\n${feedback.action}\n\n`;
    report += `Generado por IntegraTalento.com — En alianza con la consultora Talentoría.\n`;
    report += `Audita la experiencia de tus empleados de manera profesional en: https://talentoria.com/onboarding/`;

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="tool-grid" id="clima">
      {/* RATING FORM */}
      <div className="tool-control-card" style={{ gridColumn: submitted ? '1 / span 2' : 'auto' }}>
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Termómetro de Satisfacción
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Evaluación de Primera Semana
        </h3>

        {!submitted ? (
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '2rem' }}>
              Por favor, califica cada una de las siguientes afirmaciones según tu experiencia real durante tus primeros días en la empresa (Escala del 1 al 5).
            </p>

            {categories.map((cat) => (
              <div key={cat.id} style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.5rem' }}>
                <h4 style={{ color: 'var(--primary)', marginBottom: '0.35rem', fontSize: '1.05rem' }}>{cat.label}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{cat.desc}</p>
                
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                  {[1, 2, 3, 4, 5].map((val) => {
                    const isSelected = ratings[cat.id] === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => handleRatingChange(cat.id, val)}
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
                    {ratings[cat.id] === 1 ? 'Total desacuerdo 🔴' : ratings[cat.id] === 5 ? 'Total acuerdo 🟢' : 'Neutral 🟡'}
                  </span>
                </div>
              </div>
            ))}

            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setSubmitted(true)}>
              📊 Generar Diagnóstico de Clima de Bienvenida
            </button>
          </div>
        ) : (
          /* REPORT DISPLAY */
          <div style={{ padding: '1rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', alignItems: 'center' }}>
              
              {/* ACCORDING SCORE GAUGE */}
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
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 600 }}>Satisfacción</span>
                  </div>
                </div>
                <h4 style={{ marginTop: '1.5rem', fontSize: '1.2rem', color: feedback.color }}>{feedback.title}</h4>
              </div>

              {/* REPORT DETAILS */}
              <div>
                <h3 style={{ marginTop: 0 }}>Análisis de Clima Corporativo Inicial</h3>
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
                  <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>🛠️ Plan de Intervención Recomendado:</h4>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
                    {feedback.action}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button className="btn btn-outline" onClick={handleCopyReport}>
                    {copied ? '✓ ¡Copiado!' : '📋 Copiar Reporte Completo'}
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
