'use client';
import { useState, useEffect } from 'react';

export default function ChecklistClient() {
  const [modality, setModality] = useState('onsite');
  const [roleType, setRoleType] = useState('tech');
  const [customTaskText, setCustomTaskText] = useState('');
  const [tasks, setTasks] = useState([]);
  const [copied, setCopied] = useState(false);

  // Initialize and load default tasks based on settings
  useEffect(() => {
    const list = [
      { id: '1', text: 'Enviar contrato firmado y recolectar documentos de expediente (RFC, IMSS, etc.)', category: 'Administración' },
      { id: '2', text: 'Notificar formalmente al equipo directo sobre la fecha de ingreso e información del nuevo integrante', category: 'Comunicación' },
      { id: '3', text: 'Presentar y formalizar la asignación del Buddy (compañero guía de acompañamiento)', category: 'Socialización' },
    ];

    // Modality based tasks
    if (modality === 'remote') {
      list.push({ id: 'mod1', text: 'Confirmar recepción y configuración física del equipo de cómputo en el domicilio del colaborador', category: 'Logística' });
      list.push({ id: 'mod2', text: 'Enviar credenciales seguras de acceso (correo, VPN, canales de chat) mediante bóveda de contraseñas', category: 'TI' });
      list.push({ id: 'mod3', text: 'Agendar llamada virtual corta de bienvenida de 15 minutos en Zoom/Teams con el equipo', category: 'Socialización' });
    } else if (modality === 'hybrid') {
      list.push({ id: 'mod4', text: 'Coordinar los días presenciales en oficina y los días de trabajo remoto de su primera semana', category: 'Logística' });
      list.push({ id: 'mod5', text: 'Asegurar credenciales de acceso físico para las oficinas y accesos digitales seguros para VPN corporativa', category: 'TI' });
      list.push({ id: 'mod6', text: 'Preparar credenciales de comedor o pases de estacionamiento si aplican', category: 'Logística' });
    } else {
      list.push({ id: 'mod7', text: 'Asignar, limpiar e instalar físicamente el escritorio de trabajo y silla ergonómica del colaborador', category: 'Logística' });
      list.push({ id: 'mod8', text: 'Entregar kit de bienvenida físico (termo de agua, libreta institucional, plumas, mochila de marca)', category: 'Bienvenida' });
      list.push({ id: 'mod9', text: 'Realizar un recorrido guiado por las oficinas mostrando salidas de emergencia, sanitarios, cafetería y áreas comunes', category: 'Logística' });
    }

    // Role-specific tasks
    if (roleType === 'tech') {
      list.push({ id: 'role1', text: 'Asignar accesos a repositorios de código (GitHub/GitLab) y herramientas de gestión técnica (Jira)', category: 'TI' });
      list.push({ id: 'role2', text: 'Agendar sesión técnica individual de 45 minutos con el líder técnico o arquitecto de software', category: 'Entrenamiento' });
    } else if (roleType === 'sales') {
      list.push({ id: 'role3', text: 'Habilitar cuenta y accesos en el CRM de ventas de la organización (HubSpot/Salesforce)', category: 'TI' });
      list.push({ id: 'role4', text: 'Agendar sesiones de shadowing de llamadas y demostraciones con vendedores experimentados', category: 'Entrenamiento' });
    } else if (roleType === 'admin') {
      list.push({ id: 'role5', text: 'Proporcionar accesos a sistemas administrativos o ERP financiero corporativo (SAP/Aspel)', category: 'TI' });
      list.push({ id: 'role6', text: 'Revisión y firma de políticas de compras, políticas de gastos de viaje y reembolsos oficiales', category: 'Administración' });
    } else {
      list.push({ id: 'role7', text: 'Entregar e instruir sobre el uso de Equipo de Protección Personal (EPP) y normas de seguridad en planta', category: 'Seguridad' });
      list.push({ id: 'role8', text: 'Asignar credenciales de acceso a tableros de control operativo o sistemas de logística y almacén', category: 'TI' });
    }

    setTasks(list.map(t => ({ ...t, checked: false })));
  }, [modality, roleType]);

  const handleToggle = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, checked: !t.checked } : t));
  };

  const handleAddCustomTask = (e) => {
    e.preventDefault();
    if (!customTaskText.trim()) return;

    const newTask = {
      id: `custom-${Date.now()}`,
      text: customTaskText.trim(),
      category: 'Personalizado',
      checked: false
    };

    setTasks(prev => [...prev, newTask]);
    setCustomTaskText('');
  };

  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleCopyChecklist = () => {
    let text = `=========================================\n`;
    text += `CHECKLIST DE PRIMER DÍA PERSONALIZADO\n`;
    text += `=========================================\n`;
    text += `Modalidad: ${modality === 'remote' ? '100% Remoto' : modality === 'hybrid' ? 'Híbrido' : '100% Presencial'}\n`;
    text += `Área de Trabajo: ${roleType === 'tech' ? 'Tecnología' : roleType === 'sales' ? 'Ventas' : roleType === 'admin' ? 'Administración' : 'Operaciones'}\n\n`;

    tasks.forEach(task => {
      text += `[${task.checked ? 'X' : ' '}] (${task.category}) ${task.text}\n`;
    });

    text += `\nGenerado gratis por IntegraTalento.com — Con el respaldo de Talentoría.\n`;
    text += `Obtén asesoría formal para estructurar tu inducción en: https://talentoria.com/onboarding/`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const totalCount = tasks.length;
  const checkedCount = tasks.filter(t => t.checked).length;
  const progressPercent = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;

  return (
    <div className="tool-grid" id="checklist">
      {/* CONTROLS */}
      <div className="tool-control-card">
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Configuración
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Parámetros de Bienvenida
        </h3>

        <div className="form-group">
          <label className="form-label" htmlFor="modality-select">Modalidad de Trabajo</label>
          <select
            id="modality-select"
            className="form-select"
            value={modality}
            onChange={(e) => setModality(e.target.value)}
          >
            <option value="onsite">100% Presencial (Oficina/Planta)</option>
            <option value="hybrid">Híbrido (Mixto)</option>
            <option value="remote">100% Remoto (Home Office)</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="role-select">Área / Perfil Profesional</label>
          <select
            id="role-select"
            className="form-select"
            value={roleType}
            onChange={(e) => setRoleType(e.target.value)}
          >
            <option value="tech">Tecnología / Ingeniería</option>
            <option value="sales">Ventas y Comercial</option>
            <option value="admin">Administración y Finanzas</option>
            <option value="ops">Operaciones y Logística</option>
          </select>
        </div>

        {/* ADD CUSTOM TASK FORM */}
        <h4 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary-light)', borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
          Añadir Tarea Personalizada
        </h4>
        <form onSubmit={handleAddCustomTask}>
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Ej: Firma de pagaré de laptop corporativa..."
              value={customTaskText}
              onChange={(e) => setCustomTaskText(e.target.value)}
              maxLength={150}
            />
          </div>
          <button type="submit" className="btn btn-outline" style={{ width: '100%', padding: '0.6rem 1rem' }}>
            ➕ Añadir al Checklist
          </button>
        </form>
      </div>

      {/* CHECKLIST DISPLAY */}
      <div className="tool-output-card">
        <div className="tool-output-header" style={{ background: 'var(--primary)' }}>
          <div>
            <h3 style={{ color: '#fff' }}>Checklist del Primer Día</h3>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
              {modality === 'remote' ? 'Remoto' : modality === 'hybrid' ? 'Híbrido' : 'Presencial'} • {roleType === 'tech' ? 'Tecnología' : roleType === 'sales' ? 'Ventas' : roleType === 'admin' ? 'Administración' : 'Operaciones'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
              {checkedCount} de {totalCount} tareas
            </span>
            <div style={{ width: '80px', height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--secondary)', transition: 'var(--transition)' }}></div>
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{progressPercent}%</span>
          </div>
        </div>

        <div className="tool-output-body" style={{ maxHeight: '500px', overflowY: 'auto' }}>
          {tasks.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '2rem 0' }}>
              El checklist está vacío. Agrega una tarea personalizada en el panel lateral.
            </p>
          ) : (
            <ul className="roadmap-list" style={{ padding: 0, margin: 0 }}>
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className={`roadmap-item${task.checked ? ' checked' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    padding: '0.85rem',
                    borderBottom: '1px solid var(--border-light)',
                    background: task.checked ? 'rgba(0,0,0,0.02)' : 'transparent',
                    borderRadius: '4px',
                    marginBottom: '0.5rem',
                    gap: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', flex: 1 }}>
                    <input
                      type="checkbox"
                      id={`check-${task.id}`}
                      checked={task.checked}
                      onChange={() => handleToggle(task.id)}
                      style={{ marginTop: '0.3rem' }}
                    />
                    <label htmlFor={`check-${task.id}`} style={{ cursor: 'pointer', flex: 1 }}>
                      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--secondary)', fontWeight: 700, display: 'block', marginBottom: '0.15rem' }}>
                        {task.category}
                      </span>
                      <span style={{ fontSize: '0.92rem', lineHeight: '1.4', color: 'var(--text-main)' }}>{task.text}</span>
                    </label>
                  </div>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#d9534f',
                      cursor: 'pointer',
                      fontSize: '1.1rem',
                      padding: '0.1rem 0.4rem',
                      lineHeight: 1
                    }}
                    title="Eliminar tarea"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="action-row">
          <button
            className="btn btn-outline"
            onClick={handleCopyChecklist}
            style={{ minWidth: '180px' }}
          >
            {copied ? '✓ ¡Copiado!' : '📋 Copiar Checklist'}
          </button>
          <a href="#contacto" className="btn btn-primary">
            🚀 Personalizar con Talentoría
          </a>
        </div>
      </div>
    </div>
  );
}
