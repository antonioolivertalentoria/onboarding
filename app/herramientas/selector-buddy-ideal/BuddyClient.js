'use client';
import { useState } from 'react';

export default function BuddyClient() {
  const [newHireName, setNewHireName] = useState('Sofía García');
  const [newHireArea, setNewHireArea] = useState('tech');
  const [newHireStyle, setNewHireStyle] = useState('metodico');
  
  const [buddies, setBuddies] = useState([
    { name: 'Carlos Mendoza', area: 'tech', style: 'metodico', seniority: 2.5, avatar: '👨‍💻' },
    { name: 'Mariana Ríos', area: 'sales', style: 'relacional', seniority: 3, avatar: '👩‍💼' },
    { name: 'Roberto Díaz', area: 'admin', style: 'analitico', seniority: 1.5, avatar: '👨‍💼' },
    { name: 'Elena Ruiz', area: 'ops', style: 'metodico', seniority: 4, avatar: '👩‍🔬' },
    { name: 'Alejandra Silva', area: 'tech', style: 'relacional', seniority: 1.2, avatar: '👩‍💻' },
  ]);

  const [matchResult, setMatchResult] = useState(null);
  const [newBuddyName, setNewBuddyName] = useState('');
  const [newBuddyArea, setNewBuddyArea] = useState('tech');
  const [newBuddyStyle, setNewBuddyStyle] = useState('relacional');
  const [newBuddySeniority, setNewBuddySeniority] = useState(2);
  const [copied, setCopied] = useState(false);

  const handleAddBuddy = (e) => {
    e.preventDefault();
    if (!newBuddyName.trim()) return;

    const newBuddy = {
      name: newBuddyName.trim(),
      area: newBuddyArea,
      style: newBuddyStyle,
      seniority: parseFloat(newBuddySeniority) || 1,
      avatar: newBuddyStyle === 'relacional' ? '👩‍💼' : '👨‍💻'
    };

    setBuddies(prev => [...prev, newBuddy]);
    setNewBuddyName('');
  };

  const handleFindMatch = () => {
    if (!newHireName.trim()) return;

    // Calculate score for each buddy and find the highest match
    const scoredList = buddies.map(buddy => {
      let score = 0;
      
      // 1. Area match (50 points max)
      if (buddy.area === newHireArea) {
        score += 50;
      }
      
      // 2. Personality/Style match (30 points max)
      if (buddy.style === newHireStyle) {
        score += 30;
      } else if (buddy.style === 'relacional' && newHireStyle === 'metodico') {
        score += 15; // secondary compatibility
      }
      
      // 3. Seniority match (20 points max)
      if (buddy.seniority >= 2) {
        score += 20;
      } else {
        score += 10;
      }

      return { ...buddy, score };
    });

    // Sort by score descending and take the first
    scoredList.sort((a, b) => b.score - a.score);
    const bestBuddy = scoredList[0];

    setMatchResult(bestBuddy);
  };

  const getAreaLabel = (area) => {
    switch (area) {
      case 'tech': return 'Tecnología';
      case 'sales': return 'Ventas / Comercial';
      case 'admin': return 'Administración';
      case 'ops': return 'Operaciones';
      default: return '';
    }
  };

  const getStyleLabel = (style) => {
    switch (style) {
      case 'metodico': return 'Técnico / Metódico';
      case 'relacional': return 'Extrovertido / Relacional';
      case 'analitico': return 'Introvertido / Analítico';
      default: return '';
    }
  };

  const handleCopyMatch = () => {
    if (!matchResult) return;

    let msg = `=========================================\n`;
    msg += `ASIGNACIÓN OFICIAL DE BUDDY (MENTOR GUÍA)\n`;
    msg += `=========================================\n`;
    msg += `Nuevo Colaborador: ${newHireName}\n`;
    msg += `Área de Trabajo: ${getAreaLabel(newHireArea)}\n\n`;
    msg += `Buddy Asignado: ${matchResult.name}\n`;
    msg += `Compatibilidad General: ${matchResult.score}%\n`;
    msg += `Antigüedad en la Empresa: ${matchResult.seniority} años\n\n`;
    msg += `RECOMENDACIÓN DE BIENVENIDA:\n`;
    msg += `El Buddy debe contactar a ${newHireName} el primer día laboral, coordinar una sesión informal de café de 20 minutos (presencial o virtual) e instruirle sobre el directorio básico y las reglas informales de convivencia.\n\n`;
    msg += `Programa formal de Buddy diseñado gratis por IntegraTalento.com — Respaldado por Talentoría.\n`;
    msg += `Optimiza tu Buddy Program corporativo en: https://talentoria.com/onboarding/`;

    navigator.clipboard.writeText(msg);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="tool-grid" id="buddy">
      {/* FORM INPUTS */}
      <div className="tool-control-card">
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Perfil de Ingreso
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Datos del Nuevo Ingreso
        </h3>

        <div className="form-group">
          <label className="form-label" htmlFor="hire-name-input">Nombre del Nuevo Ingreso</label>
          <input
            id="hire-name-input"
            type="text"
            className="form-input"
            value={newHireName}
            onChange={(e) => setNewHireName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="hire-area-select">Área o Departamento</label>
          <select
            id="hire-area-select"
            className="form-select"
            value={newHireArea}
            onChange={(e) => setNewHireArea(e.target.value)}
          >
            <option value="tech">Tecnología / Ingeniería</option>
            <option value="sales">Ventas / Comercial</option>
            <option value="admin">Administración y Finanzas</option>
            <option value="ops">Operaciones y Planta</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="hire-style-select">Estilo de Aprendizaje / Personalidad</label>
          <select
            id="hire-style-select"
            className="form-select"
            value={newHireStyle}
            onChange={(e) => setNewHireStyle(e.target.value)}
          >
            <option value="metodico">Técnico / Metódico (Aprende con procesos y códigos)</option>
            <option value="relacional">Extrovertido / Relacional (Aprende socializando y conversando)</option>
            <option value="analitico">Introvertido / Analítico (Aprende leyendo y observando)</option>
          </select>
        </div>

        <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleFindMatch}>
          🤝 Buscar Buddy Ideal
        </button>

        {/* ADD ACTIVE BUDDY */}
        <h4 style={{ marginTop: '2.5rem', marginBottom: '1rem', color: 'var(--primary-light)', borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
          Dar de Alta un Buddy Activo
        </h4>
        <form onSubmit={handleAddBuddy}>
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Nombre del Buddy..."
              value={newBuddyName}
              onChange={(e) => setNewBuddyName(e.target.value)}
            />
          </div>
          <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <select
              className="form-select"
              value={newBuddyArea}
              onChange={(e) => setNewBuddyArea(e.target.value)}
            >
              <option value="tech">Tecnología</option>
              <option value="sales">Ventas</option>
              <option value="admin">Admin</option>
              <option value="ops">Operaciones</option>
            </select>
            <select
              className="form-select"
              value={newBuddyStyle}
              onChange={(e) => setNewBuddyStyle(e.target.value)}
            >
              <option value="metodico">Metódico</option>
              <option value="relacional">Relacional</option>
              <option value="analitico">Analítico</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label" style={{ fontSize: '0.8rem' }} htmlFor="seniority-input">Antigüedad en la empresa (años)</label>
            <input
              id="seniority-input"
              type="number"
              className="form-input"
              step="0.5"
              min="0.5"
              value={newBuddySeniority}
              onChange={(e) => setNewBuddySeniority(Math.max(0.5, parseFloat(e.target.value) || 0))}
            />
          </div>
          <button type="submit" className="btn btn-outline" style={{ width: '100%', padding: '0.5rem 1rem' }}>
            ➕ Registrar Nuevo Buddy
          </button>
        </form>
      </div>

      {/* MATCH OUTPUT DISPLAY */}
      <div className="tool-output-card" style={{ height: '100%', justifyContent: 'space-between' }}>
        <div className="tool-output-header" style={{ background: 'var(--primary)' }}>
          <div>
            <h3 style={{ color: '#fff' }}>Resultado de Emparejamiento</h3>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
              {newHireName}
            </span>
          </div>
          <span style={{ fontSize: '1.8rem' }}>🤝</span>
        </div>

        <div className="tool-output-body">
          {matchResult ? (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <div style={{ fontSize: '4.5rem', marginBottom: '1rem' }}>{matchResult.avatar}</div>
              <h3 style={{ margin: 0, color: 'var(--primary)' }}>{matchResult.name}</h3>
              <span className="hero-badge" style={{ background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none', margin: '0.75rem 0' }}>
                ¡Buddy Ideal Encontrado!
              </span>

              {/* COMPATIBILITY BAR */}
              <div style={{ maxWidth: '300px', margin: '1.5rem auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  <span>Compatibilidad</span>
                  <span>{matchResult.score}%</span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'var(--border-light)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: `${matchResult.score}%`, height: '100%', background: 'var(--secondary)', transition: 'var(--transition)' }}></div>
                </div>
              </div>

              {/* DETAILED STATS */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '2rem 0', textAlign: 'left' }}>
                <div style={{ background: 'var(--bg-soft)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', display: 'block', textTransform: 'uppercase', fontWeight: 600 }}>Área de Trabajo</span>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>{getAreaLabel(matchResult.area)}</strong>
                </div>
                <div style={{ background: 'var(--bg-soft)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', display: 'block', textTransform: 'uppercase', fontWeight: 600 }}>Perfil / Estilo</span>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>{getStyleLabel(matchResult.style)}</strong>
                </div>
              </div>

              {/* WELCOME RECOMMENDATION */}
              <div style={{ background: 'linear-gradient(135deg, var(--secondary-light) 0%, rgba(252,218,213,0.3) 100%)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--secondary)', textAlign: 'left' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--secondary-hover)' }}>📣 Instrucciones de Integración:</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
                  Solicita a <strong>{matchResult.name}</strong> contactar a <strong>{newHireName}</strong> el primer día de trabajo. Deberá realizar una sesión informal de café de 20 minutos para romper el hielo y brindarle apoyo social inicial, resolviendo dudas cotidianas sobre la cultura del equipo.
                </p>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-light)', padding: '4rem 0' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>👥</div>
              <p style={{ fontSize: '1rem', maxWidth: '300px', margin: '0 auto' }}>
                Completa el perfil del nuevo ingreso y presiona <strong>"Buscar Buddy Ideal"</strong> para iniciar el algoritmo de emparejamiento.
              </p>
            </div>
          )}
        </div>

        <div className="action-row">
          <button
            className="btn btn-outline"
            onClick={handleCopyMatch}
            style={{ width: '100%', justifyContent: 'center' }}
            disabled={!matchResult}
          >
            {copied ? '✓ ¡Asignación Copiada!' : '📋 Copiar Notificación Oficial'}
          </button>
        </div>
      </div>
    </div>
  );
}
