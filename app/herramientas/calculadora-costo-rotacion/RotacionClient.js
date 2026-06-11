'use client';
import { useState, useEffect } from 'react';

export default function RotacionClient() {
  const [lostEmployees, setLostEmployees] = useState(10);
  const [avgSalary, setAvgSalary] = useState(15000);
  const [positionLevel, setPositionLevel] = useState('operativo');
  const [recruitmentCost, setRecruitmentCost] = useState(3000);
  const [trainingCost, setTrainingCost] = useState(2500);
  const [daysVacant, setDaysVacant] = useState(30);

  const [results, setResults] = useState({
    costPerPerson: 0,
    annualTotal: 0,
    potentialSavings: 0,
    salaryCostFactor: 0,
    productivityLoss: 0,
  });

  useEffect(() => {
    // 1. Calculate Salary Cost Factor based on position level
    // Operativo: 30% of annual salary, Administrativo: 75%, Gerencial: 150%
    const annualSalary = avgSalary * 12;
    let factor = 0.3;
    if (positionLevel === 'administrativo') factor = 0.75;
    if (positionLevel === 'gerencial') factor = 1.5;
    const salaryCostFactor = Math.round(annualSalary * factor);

    // 2. Calculate Productivity Loss during vacancy (estimated daily productivity value = salary / 30 * 1.5)
    const dailyProductivityLoss = (avgSalary / 30) * 1.5;
    const productivityLoss = Math.round(daysVacant * dailyProductivityLoss);

    // 3. Sum up cost per person
    const costPerPerson = salaryCostFactor + recruitmentCost + trainingCost + productivityLoss;

    // 4. Calculate total annual cost
    const annualTotal = costPerPerson * lostEmployees;

    // 5. Potential savings (estimated 40% reduction with a professional onboarding program by Talentoría)
    const potentialSavings = Math.round(annualTotal * 0.4);

    setResults({
      costPerPerson,
      annualTotal,
      potentialSavings,
      salaryCostFactor,
      productivityLoss,
    });
  }, [lostEmployees, avgSalary, positionLevel, recruitmentCost, trainingCost, daysVacant]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="tool-grid" id="calculadora">
      {/* CONTROL CARD */}
      <div className="tool-control-card">
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Calculadora de Costos
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Datos de la Organización
        </h3>

        <div className="form-group">
          <label className="form-label" htmlFor="lost-employees-input">
            Colaboradores perdidos al año
          </label>
          <input
            id="lost-employees-input"
            type="number"
            className="form-input"
            min="1"
            value={lostEmployees}
            onChange={(e) => setLostEmployees(Math.max(1, parseInt(e.target.value) || 0))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Número de personas que abandonan voluntariamente la empresa al año.
          </span>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="salary-input">
            Salario mensual promedio bruto ($ MXN)
          </label>
          <input
            id="salary-input"
            type="number"
            className="form-input"
            min="1000"
            step="500"
            value={avgSalary}
            onChange={(e) => setAvgSalary(Math.max(0, parseInt(e.target.value) || 0))}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="level-select">
            Nivel del puesto predominante
          </label>
          <select
            id="level-select"
            className="form-select"
            value={positionLevel}
            onChange={(e) => setPositionLevel(e.target.value)}
          >
            <option value="operativo">Operativo / Auxiliar / Técnico (Impacto 30%)</option>
            <option value="administrativo">Administrativo / Analista / Ejecutivo (Impacto 75%)</option>
            <option value="gerencial">Gerencial / Dirección / Especialista (Impacto 150%)</option>
          </select>
        </div>

        <h4 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary-light)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
          Gastos Adicionales de Reemplazo
        </h4>

        <div className="form-group">
          <label className="form-label" htmlFor="rec-cost-input">
            Costo de reclutamiento por persona ($ MXN)
          </label>
          <input
            id="rec-cost-input"
            type="number"
            className="form-input"
            value={recruitmentCost}
            onChange={(e) => setRecruitmentCost(Math.max(0, parseInt(e.target.value) || 0))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Publicación de vacantes, psicometrías, firmas externas, y tiempo del equipo de atracción de talento.
          </span>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="train-cost-input">
            Costo de capacitación por persona ($ MXN)
          </label>
          <input
            id="train-cost-input"
            type="number"
            className="form-input"
            value={trainingCost}
            onChange={(e) => setTrainingCost(Math.max(0, parseInt(e.target.value) || 0))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Costos de inducción, licencias de software de entrenamiento, material de bienvenida, y tiempo de supervisores directos.
          </span>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="vacant-days-input">
            Días promedio que la vacante está vacía
          </label>
          <input
            id="vacant-days-input"
            type="number"
            className="form-input"
            value={daysVacant}
            onChange={(e) => setDaysVacant(Math.max(0, parseInt(e.target.value) || 0))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Días transcurridos desde que sale el colaborador hasta que el nuevo ingreso alcanza el ritmo del equipo.
          </span>
        </div>
      </div>

      {/* OUTPUT CARD */}
      <div className="tool-output-card" style={{ height: '100%', justifyContent: 'space-between' }}>
        <div className="tool-output-header" style={{ background: 'var(--primary)' }}>
          <div>
            <h3 style={{ color: '#fff' }}>Impacto Financiero de la Rotación</h3>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
              Cálculo estimado para {lostEmployees} bajas al año
            </span>
          </div>
          <span style={{ fontSize: '1.8rem' }}>🧮</span>
        </div>

        <div className="tool-output-body">
          {/* STATS HIGHLIGHT */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ background: 'var(--bg-soft)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-light)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', textTransform: 'uppercase', fontWeight: 600 }}>Costo Por Baja</span>
              <h4 style={{ fontSize: '1.8rem', color: 'var(--secondary)', margin: '0.5rem 0 0 0' }}>
                {formatCurrency(results.costPerPerson)}
              </h4>
            </div>

            <div style={{ background: 'var(--primary-light)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'white' }}>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', fontWeight: 600 }}>Costo Total Anual</span>
              <h4 style={{ fontSize: '1.8rem', color: 'var(--accent)', margin: '0.5rem 0 0 0' }}>
                {formatCurrency(results.annualTotal)}
              </h4>
            </div>
          </div>

          {/* DETAILED BREAKDOWN */}
          <h4 style={{ color: 'var(--primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
            Desglose del Costo por Persona
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2.5rem 0' }}>
            {[
              { label: 'Costo por Curva de Aprendizaje (Factor Salarial)', value: results.salaryCostFactor, desc: 'Falta de eficiencia en el puesto inicial (NOM-035).' },
              { label: 'Pérdida de Productividad Operativa', value: results.productivityLoss, desc: 'Impacto por días con vacante desierta.' },
              { label: 'Gastos Directos de Reclutamiento y Selección', value: recruitmentCost, desc: 'Publicidad de vacantes y plataformas de selección.' },
              { label: 'Gastos de Inducción, Capacitación y Bienvenida', value: trainingCost, desc: 'Inversión en onboarding y entrenamiento inicial.' }
            ].map((item, idx) => (
              <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '0.75rem 0', borderBottom: '1px dotted var(--border-light)' }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)', display: 'block' }}>{item.label}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{item.desc}</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--primary)', marginLeft: '1rem', whiteSpace: 'nowrap' }}>
                  {formatCurrency(item.value)}
                </span>
              </li>
            ))}
          </ul>

          {/* SAVINGS HIGHLIGHT SECTION */}
          <div style={{ background: 'linear-gradient(135deg, var(--secondary-light) 0%, rgba(252,218,213,0.3) 100%)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--secondary)' }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--secondary-hover)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              💡 Potencial de Ahorro con Onboarding Profesional
            </h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
              Con un programa de acompañamiento estratégico estructurado y validado por <strong>Talentoría</strong>, las empresas mexicanas logran <strong>reducir la rotación temprana hasta en un 40%</strong>.
            </p>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Ahorro estimado para tu empresa:</span>
              <strong style={{ fontSize: '1.3rem', color: 'var(--secondary-hover)' }}>{formatCurrency(results.potentialSavings)} / año</strong>
            </div>
          </div>
        </div>

        <div className="action-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', maxWidth: '50%' }}>
            *Cálculos basados en estándares de la Asociación Mexicana en Dirección de Recursos Humanos (AMEDIRH).
          </span>
          <a href="#contacto" className="btn btn-primary">
            🚀 Detener la Rotación con Talentoría
          </a>
        </div>
      </div>
    </div>
  );
}
