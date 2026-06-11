'use client';
import { useState, useEffect } from 'react';

export default function RoiClient() {
  const [newHires, setNewHires] = useState(40);
  const [avgSalary, setAvgSalary] = useState(15000);
  const [currentTurnoverRate, setCurrentTurnoverRate] = useState(25); // in % (early 90-day turnover)
  const [turnoverCost, setTurnoverCost] = useState(45000); // Cost of turnover per person
  const [onboardingCost, setOnboardingCost] = useState(3000); // Investment in onboarding per person (kit, training)

  const [results, setResults] = useState({
    lostHiresCurrent: 0,
    currentTotalCost: 0,
    lostHiresNew: 0,
    newTotalCost: 0,
    grossSavings: 0,
    totalInvestment: 0,
    netSavings: 0,
    roiPercent: 0,
  });

  useEffect(() => {
    // 1. Current Situation
    const lostHiresCurrent = (newHires * (currentTurnoverRate / 100));
    const currentTotalCost = lostHiresCurrent * turnoverCost;

    // 2. Expected Situation with Structured Onboarding (typical 40% reduction in early turnover)
    const expectedTurnoverRate = currentTurnoverRate * 0.6; // e.g. 25% becomes 15%
    const lostHiresNew = (newHires * (expectedTurnoverRate / 100));
    const newTotalCost = lostHiresNew * turnoverCost;

    // 3. Financial calculations
    const grossSavings = currentTotalCost - newTotalCost;
    const totalInvestment = newHires * onboardingCost;
    const netSavings = grossSavings - totalInvestment;
    const roiPercent = totalInvestment > 0 ? Math.round((netSavings / totalInvestment) * 100) : 0;

    setResults({
      lostHiresCurrent: Math.round(lostHiresCurrent * 10) / 10,
      currentTotalCost: Math.round(currentTotalCost),
      lostHiresNew: Math.round(lostHiresNew * 10) / 10,
      newTotalCost: Math.round(newTotalCost),
      grossSavings: Math.round(grossSavings),
      totalInvestment: Math.round(totalInvestment),
      netSavings: Math.round(netSavings),
      roiPercent,
    });
  }, [newHires, currentTurnoverRate, turnoverCost, onboardingCost]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="tool-grid" id="calculadora-roi">
      {/* CONTROLS */}
      <div className="tool-control-card">
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Simulador de ROI
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Datos e Inversión
        </h3>

        <div className="form-group">
          <label className="form-label" htmlFor="new-hires-input">Nuevas contrataciones al año</label>
          <input
            id="new-hires-input"
            type="number"
            className="form-input"
            min="1"
            value={newHires}
            onChange={(e) => setNewHires(Math.max(1, parseInt(e.target.value) || 0))}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="current-turnover-input">Tasa actual de rotación en los primeros 90 días (%)</label>
          <input
            id="current-turnover-input"
            type="number"
            className="form-input"
            min="1"
            max="100"
            value={currentTurnoverRate}
            onChange={(e) => setCurrentTurnoverRate(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Porcentaje de colaboradores nuevos que renuncian voluntariamente antes de los 3 meses.
          </span>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="turnover-cost-input">Costo de rotación estimado por persona ($ MXN)</label>
          <input
            id="turnover-cost-input"
            type="number"
            className="form-input"
            min="1000"
            value={turnoverCost}
            onChange={(e) => setTurnoverCost(Math.max(0, parseInt(e.target.value) || 0))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Reclutamiento, finiquito, tiempo de capacitación y productividad perdida (típicamente de $30k a $90k).
          </span>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="onboarding-cost-input">Inversión en Onboarding por persona ($ MXN)</label>
          <input
            id="onboarding-cost-input"
            type="number"
            className="form-input"
            min="100"
            value={onboardingCost}
            onChange={(e) => setOnboardingCost(Math.max(0, parseInt(e.target.value) || 0))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Costo estimado de kit de bienvenida, licencias de software, manuales e inducción formal por persona.
          </span>
        </div>
      </div>

      {/* RESULTS DISPLAY */}
      <div className="tool-output-card" style={{ height: '100%', justifyContent: 'space-between' }}>
        <div className="tool-output-header" style={{ background: 'var(--primary)' }}>
          <div>
            <h3 style={{ color: '#fff' }}>Estudio Financiero del Retorno (ROI)</h3>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
              Plan de inducción corporativo estandarizado
            </span>
          </div>
          <span style={{ fontSize: '1.8rem' }}>💸</span>
        </div>

        <div className="tool-output-body">
          {/* STATS HIGHLIGHT */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ background: 'var(--bg-soft)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-light)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', textTransform: 'uppercase', fontWeight: 600 }}>Ahorro Anual Neto</span>
              <h4 style={{ fontSize: '1.8rem', color: results.netSavings >= 0 ? 'var(--secondary)' : '#d9534f', margin: '0.5rem 0 0 0' }}>
                {formatCurrency(results.netSavings)}
              </h4>
            </div>

            <div style={{ background: 'var(--primary-light)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'white' }}>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', fontWeight: 600 }}>Porcentaje de ROI</span>
              <h4 style={{ fontSize: '1.8rem', color: results.roiPercent >= 0 ? 'var(--accent)' : '#d9534f', margin: '0.5rem 0 0 0' }}>
                {results.roiPercent}%
              </h4>
            </div>
          </div>

          {/* DETAILED RESULTS COMPARISON */}
          <h4 style={{ color: 'var(--primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
            Análisis Comparativo del Retorno
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2.5rem 0' }}>
            <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px dotted var(--border-light)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Contrataciones perdidas al año (Tasa del {currentTurnoverRate}%)</span>
              <strong style={{ color: 'var(--primary)' }}>{results.lostHiresCurrent} personas</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px dotted var(--border-light)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Costo financiero actual por rotación temprana</span>
              <strong style={{ color: 'var(--primary)' }}>{formatCurrency(results.currentTotalCost)}</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px dotted var(--border-light)', background: 'rgba(0,0,0,0.01)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>Contrataciones perdidas con Onboarding (Reducción 40%)</span>
              <strong style={{ color: 'var(--secondary)' }}>{results.lostHiresNew} personas</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px dotted var(--border-light)', background: 'rgba(0,0,0,0.01)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>Costo de rotación estimado con Onboarding</span>
              <strong style={{ color: 'var(--secondary)' }}>{formatCurrency(results.newTotalCost)}</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px dotted var(--border-light)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Presupuesto total invertido en Onboarding</span>
              <strong style={{ color: 'var(--primary)' }}>{formatCurrency(results.totalInvestment)}</strong>
            </li>
          </ul>

          {/* EXPLANATORY BLOCK */}
          <div style={{ background: 'linear-gradient(135deg, var(--secondary-light) 0%, rgba(252,218,213,0.3) 100%)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--secondary)' }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--secondary-hover)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              📊 Justificación ante Finanzas y Dirección
            </h4>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
              {results.roiPercent >= 0 ? (
                <span>
                  Un retorno de inversión del <strong>{results.roiPercent}%</strong> demuestra que implementar un onboarding profesional con <strong>Talentoría</strong> no representa un gasto operativo, sino una inversión altamente rentable. Por cada peso invertido en capacitar y dar la bienvenida al nuevo colaborador, tu empresa recuperará <strong>{Math.round((results.netSavings / results.totalInvestment + 1) * 100) / 100} pesos</strong> al mitigar la costosa deserción de talento.
                </span>
              ) : (
                <span>
                  Ajusta la tasa de rotación o reduce el costo por persona para modelar escenarios viables. Un acompañamiento digital eficiente reduce la inversión por persona de forma drástica.
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="action-row">
          <a href="#contacto" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
            🚀 Presentar Proyecto de Onboarding con Talentoría
          </a>
        </div>
      </div>
    </div>
  );
}
