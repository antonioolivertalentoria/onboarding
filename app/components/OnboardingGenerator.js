'use client';
import { useState, useEffect } from 'react';

export default function OnboardingGenerator() {
  const [department, setDepartment] = useState('tech');
  const [modality, setModality] = useState('remote');
  const [duration, setDuration] = useState('30');
  const [tasks, setTasks] = useState([]);
  const [checkedTasks, setCheckedTasks] = useState({});
  const [copied, setCopied] = useState(false);

  // Generate tasks based on selection
  useEffect(() => {
    const list = [];
    
    // 1. PRE-ONBOARDING
    const preTasks = {
      title: 'Pre-Onboarding (Antes del Día 1)',
      items: [
        'Asegurar firma de contrato y recopilación de documentos legales.',
        'Notificar al equipo del nuevo ingreso (nombre, rol y fecha de inicio).'
      ]
    };
    if (modality === 'remote') {
      preTasks.items.push('Enviar kit de hardware (laptop, monitor, periféricos) a su domicilio.');
      preTasks.items.push('Enviar credenciales de acceso seguras para correo institucional y VPN.');
    } else if (modality === 'hybrid') {
      preTasks.items.push('Coordinar qué días trabajará en oficina y qué días de forma remota.');
      preTasks.items.push('Configurar accesos físicos y asegurar laptop para traslado seguro.');
    } else {
      preTasks.items.push('Asignar y limpiar el escritorio físico del nuevo colaborador.');
      preTasks.items.push('Preparar kit físico de bienvenida (libreta, pluma, termo y termo de marca).');
    }
    list.push(preTasks);

    // 2. DÍA 1
    const day1Tasks = {
      title: 'Día 1 (Bienvenida e Inmersión Cultural)',
      items: [
        'Sesión de bienvenida oficial con el equipo de Recursos Humanos.',
        'Presentación oficial de la Misión, Visión y Valores de la empresa.',
        'Asignación formal de su "Buddy" (compañero guía de acompañamiento).'
      ]
    };
    if (modality === 'remote') {
      day1Tasks.items.push('Realizar un café virtual de bienvenida de 30 minutos con el equipo en Zoom/Meet.');
      day1Tasks.items.push('Asegurar que el primer día no tenga más de 3 horas de videollamadas para evitar fatiga.');
    } else {
      day1Tasks.items.push('Coordinar una comida de integración presencial con el equipo directo.');
      day1Tasks.items.push('Realizar un recorrido guiado por las oficinas y áreas comunes.');
    }
    list.push(day1Tasks);

    // 3. SEMANA 1
    const week1Tasks = {
      title: 'Semana 1 (Entrenamiento e Integración al Puesto)',
      items: [
        'Reunión de expectativas mutuas: alinear objetivos a corto y mediano plazo.',
        'Revisión a fondo del organigrama de la empresa y flujos de trabajo principales.'
      ]
    };
    
    // Add department specific tasks
    if (department === 'tech') {
      week1Tasks.items.push('Configurar el entorno de desarrollo local y obtener accesos a repositorios (GitHub/GitLab).');
      week1Tasks.items.push('Sesión técnica de 1 hora con el Tech Lead para entender la arquitectura del software.');
      week1Tasks.items.push('Asignar su primer "Good First Issue" (tarea sencilla) para que despliegue a producción.');
    } else if (department === 'sales') {
      week1Tasks.items.push('Entrenamiento en el uso del CRM comercial (Hubspot/Salesforce).');
      week1Tasks.items.push('Shadowing comercial: escuchar a un ejecutivo senior en al menos 3 llamadas de venta.');
      week1Tasks.items.push('Revisar metas mensuales de prospección y esquema de comisiones.');
    } else if (department === 'admin') {
      week1Tasks.items.push('Inducción en el ERP financiero o administrativo de la empresa.');
      week1Tasks.items.push('Revisión de políticas corporativas de compras, gastos y reembolsos.');
      week1Tasks.items.push('Reunión de alineación de controles internos y calendario de cierres mensuales.');
    } else {
      week1Tasks.items.push('Capacitación en los sistemas operativos y flujos logísticos clave.');
      week1Tasks.items.push('Revisión de indicadores de calidad y normas de seguridad en planta o logística.');
      week1Tasks.items.push('Shadowing del líder de operaciones en un recorrido de procesos estándar.');
    }
    list.push(week1Tasks);

    // 4. PRIMEROS 30 DÍAS
    if (duration === '30' || duration === '90') {
      const month1Tasks = {
        title: 'Primeros 30 Días (Autonomía y Primeros Logros)',
        items: [
          'Agendar sesión formal de feedback de los primeros 30 días con Recursos Humanos.',
          'Primer entregable o proyecto autónomo completado con éxito.',
          'Revisión semanal de 15 minutos (One-on-One) con el líder directo.'
        ]
      };
      if (modality === 'remote' || modality === 'hybrid') {
        month1Tasks.items.push('Evaluar la efectividad de las herramientas digitales y accesos remotos del colaborador.');
      }
      list.push(month1Tasks);
    }

    // 5. PRIMEROS 90 DÍAS
    if (duration === '90') {
      const month3Tasks = {
        title: 'Días 31 a 90 (Fidelización y Consolidación)',
        items: [
          'Evaluación formal de desempeño del periodo de prueba.',
          'Sesión de cierre del Buddy Program: evaluar el impacto del mentor y del nuevo ingreso.',
          'Establecer el plan individual de capacitación a largo plazo.',
          'Planificación del desarrollo de carrera del colaborador en base a sus fortalezas.'
        ]
      };
      list.push(month3Tasks);
    }

    setTasks(list);
    setCheckedTasks({});
  }, [department, modality, duration]);

  // Handle checking/unchecking tasks
  const handleCheck = (groupIndex, itemIndex) => {
    const key = `${groupIndex}-${itemIndex}`;
    setCheckedTasks(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Calculate stats
  const totalTasksCount = tasks.reduce((acc, curr) => acc + curr.items.length, 0);
  const checkedCount = Object.values(checkedTasks).filter(Boolean).length;
  const progressPercent = totalTasksCount > 0 ? Math.round((checkedCount / totalTasksCount) * 100) : 0;

  // Copy plain text to clipboard
  const handleCopy = () => {
    let text = `=========================================\n`;
    text += `PLAN DE ONBOARDING PERSONALIZADO\n`;
    text += `=========================================\n`;
    text += `Departamento: ${getDeptLabel(department)}\n`;
    text += `Modalidad: ${getModalityLabel(modality)}\n`;
    text += `Duración: ${duration} Días\n\n`;

    tasks.forEach(group => {
      text += `## ${group.title}\n`;
      group.items.forEach((item, index) => {
        text += `[ ] ${item}\n`;
      });
      text += `\n`;
    });

    text += `Generado por IntegraTalento.com — Con el respaldo estratégico de Talentoría.\n`;
    text += `Obtén una inducción corporativa certificada en: https://talentoria.com/onboarding/`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const getDeptLabel = (key) => {
    switch(key) {
      case 'tech': return 'Tecnología / Ingeniería';
      case 'sales': return 'Ventas y Comercial';
      case 'admin': return 'Administración y Finanzas';
      case 'ops': return 'Operaciones';
      default: return '';
    }
  };

  const getModalityLabel = (key) => {
    switch(key) {
      case 'remote': return '100% Remoto';
      case 'hybrid': return 'Esquema Híbrido';
      case 'onsite': return '100% Presencial';
      default: return '';
    }
  };

  return (
    <div className="tool-grid" id="herramienta">
      {/* CONTROLS */}
      <div className="tool-control-card">
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Herramienta Gratis
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Configura tu Plan
        </h3>
        
        <div className="form-group">
          <label className="form-label" htmlFor="dept-select">Área o Departamento</label>
          <select 
            id="dept-select" 
            className="form-select" 
            value={department} 
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="tech">Tecnología / Ingeniería</option>
            <option value="sales">Ventas / Comercial</option>
            <option value="admin">Administración y Finanzas</option>
            <option value="ops">Operaciones y Cadena de Suministro</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="modality-select">Modalidad Laboral</label>
          <select 
            id="modality-select" 
            className="form-select" 
            value={modality} 
            onChange={(e) => setModality(e.target.value)}
          >
            <option value="remote">100% Remoto (WFH)</option>
            <option value="hybrid">Híbrido (Mixto)</option>
            <option value="onsite">100% Presencial (Oficina/Planta)</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="duration-select">Duración del Acompañamiento</label>
          <select 
            id="duration-select" 
            className="form-select" 
            value={duration} 
            onChange={(e) => setDuration(e.target.value)}
          >
            <option value="7">Primera Semana (Básico)</option>
            <option value="30">Primeros 30 Días (Recomendado)</option>
            <option value="90">Primeros 90 Días (Integral / Completo)</option>
          </select>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '2rem', marginBottom: 0 }}>
          💡 Modifica los selectores para adaptar instantáneamente las tareas al perfil de tu nuevo ingreso.
        </p>
      </div>

      {/* OUTPUT ROADMAP */}
      <div className="tool-output-card">
        <div className="tool-output-header">
          <div>
            <h3>Plan de Onboarding Personalizado</h3>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
              {getDeptLabel(department)} • {getModalityLabel(modality)}
            </span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '80px', height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--secondary)', transition: 'var(--transition)' }}></div>
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{progressPercent}%</span>
          </div>
        </div>

        <div className="tool-output-body">
          {tasks.map((group, gIndex) => (
            <div className="roadmap-group" key={gIndex}>
              <h4 className="roadmap-title">
                <span>{gIndex + 1}</span> {group.title}
              </h4>
              <ul className="roadmap-list">
                {group.items.map((item, iIndex) => {
                  const isChecked = !!checkedTasks[`${gIndex}-${iIndex}`];
                  return (
                    <li className={`roadmap-item${isChecked ? ' checked' : ''}`} key={iIndex}>
                      <input 
                        type="checkbox" 
                        id={`check-${gIndex}-${iIndex}`}
                        checked={isChecked}
                        onChange={() => handleCheck(gIndex, iIndex)}
                      />
                      <label htmlFor={`check-${gIndex}-${iIndex}`} style={{ cursor: 'pointer' }}>
                        <span>{item}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="action-row">
          <button 
            className="btn btn-outline" 
            onClick={handleCopy}
            style={{ minWidth: '170px' }}
          >
            {copied ? '✓ ¡Copiado!' : '📋 Copiar Plan'}
          </button>
          
          <a href="#contacto" className="btn btn-primary">
            🚀 Personalizar con Talentoría
          </a>
        </div>
      </div>
    </div>
  );
}
