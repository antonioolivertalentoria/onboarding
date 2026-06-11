'use client';
import { useState, useEffect } from 'react';

export default function ManualClient() {
  const [companyType, setCompanyType] = useState('corporativo');
  const [companyName, setCompanyName] = useState('Mi Empresa S.A.');
  const [values, setValues] = useState('Integridad, Trabajo en Equipo, Innovación');
  const [policies, setPolicies] = useState({
    dressCode: true,
    softwareUse: true,
    expenses: false,
    security: false,
    attendance: true,
  });
  const [outline, setOutline] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const list = [
      {
        title: 'Sección 1: Bienvenidos a la Familia',
        items: [
          'Carta formal de bienvenida del Director General / Fundadores.',
          `Historia e hitos importantes de la fundación de ${companyName}.`,
          'Misión y Visión: el propósito trascendente de la organización.',
          `Nuestros Valores Institucionales: ${values}.`
        ]
      },
      {
        title: 'Sección 2: Entendiendo la Organización',
        items: [
          'Organigrama General: líderes y departamentos clave.',
          'Nuestras principales marcas, servicios o productos en el mercado.',
          'El perfil de nuestro cliente ideal y diferenciadores de marca.',
          'Cumplimiento y normatividad: la importancia del Código de Ética.'
        ]
      }
    ];

    const policiesSection = {
      title: 'Sección 3: Lineamientos y Políticas de Convivencia',
      items: []
    };

    if (policies.attendance) {
      policiesSection.items.push('Registro de asistencia, retardos, justificaciones y solicitud de vacaciones.');
    }
    if (policies.dressCode) {
      policiesSection.items.push('Código de vestimenta oficial: lineamientos para días hábiles y eventos formales.');
    }
    if (policies.softwareUse) {
      policiesSection.items.push('Política de uso de herramientas digitales, software corporativo, redes sociales y VPN.');
    }
    if (policies.expenses) {
      policiesSection.items.push('Política de compras de insumos, comprobación de viáticos y reembolsos corporativos.');
    }
    if (policies.security) {
      policiesSection.items.push('Normas de seguridad interna, salidas de emergencia y uso obligatorio de Equipo de Protección Personal (EPP).');
    }
    list.push(policiesSection);

    // Operations / Department Specific Section
    const opsSection = {
      title: 'Sección 4: Integración Práctica al Puesto',
      items: []
    };

    if (companyType === 'corporativo') {
      opsSection.items.push('Uso de salas de juntas y reservación de espacios colaborativos (esquemas híbridos).');
      opsSection.items.push('Introducción a los canales oficiales de mensajería (Slack/Teams) y etiqueta de correos.');
      opsSection.items.push('Programa de Beneficios e incentivos corporativos (convenios, gimnasios, cajas de ahorro).');
    } else if (companyType === 'planta') {
      opsSection.items.push('Protocolo estricto de seguridad industrial, rutas de evacuación e Higiene Ocupacional (NOM-030).');
      opsSection.items.push('Distribución de turnos operativos, descansos obligatorios e incidencias en planta.');
      opsSection.items.push('Uso y resguardo de herramientas de manufactura y tableros de control.');
    } else {
      opsSection.items.push('Protocolo premium de Atención al Cliente y políticas de devoluciones en tienda.');
      opsSection.items.push('Manejo de cajas, arqueo de ventas diarias y políticas de inventarios.');
      opsSection.items.push('Imagen de sucursal, acomodo de mercancías y reglas de exhibición.');
    }
    list.push(opsSection);

    // Final Stage
    list.push({
      title: 'Sección 5: Tu Acompañamiento y Evaluación',
      items: [
        'El Buddy Program: tu mentor de apoyo en tus primeros 90 días.',
        'Sesión formal de One-on-One semanal con tu supervisor directo.',
        'Evaluación del periodo de prueba y establecimiento de tus metas anuales.',
        'Directorio de contactos clave: RH, TI, Compras, Nóminas e Incidencias.'
      ]
    });

    setOutline(list);
  }, [companyType, companyName, values, policies]);

  const handlePolicyChange = (key) => {
    setPolicies(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleCopyOutline = () => {
    let text = `=========================================\n`;
    text += `ESTRUCTURA DEL MANUAL DE INDUCCIÓN DE PERSONAL\n`;
    text += `=========================================\n`;
    text += `Organización: ${companyName}\n`;
    text += `Tipo de Operación: ${companyType.toUpperCase()}\n`;
    text += `Valores Clave: ${values}\n\n`;

    outline.forEach(section => {
      text += `## ${section.title}\n`;
      section.items.forEach((item, index) => {
        text += `${index + 1}. ${item}\n`;
      });
      text += `\n`;
    });

    text += `Generado por IntegraTalento.com — En alianza con la consultora Talentoría.\n`;
    text += `Obtén manuales de bienvenida personalizados y certificados en: https://talentoria.com/onboarding/`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="tool-grid" id="generador-manual">
      {/* CONTROLS */}
      <div className="tool-control-card">
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Configuración
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Datos del Manual
        </h3>

        <div className="form-group">
          <label className="form-label" htmlFor="company-name-input">Nombre de la Empresa</label>
          <input
            id="company-name-input"
            type="text"
            className="form-input"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="values-input">Valores Corporativos (separados por comas)</label>
          <input
            id="values-input"
            type="text"
            className="form-input"
            value={values}
            placeholder="Ej: Calidad, Empatía, Confianza"
            onChange={(e) => setValues(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="company-type-select">Giro / Tipo de Empresa</label>
          <select
            id="company-type-select"
            className="form-select"
            value={companyType}
            onChange={(e) => setCompanyType(e.target.value)}
          >
            <option value="corporativo">Corporativo / Oficina / Administrativo</option>
            <option value="planta">Planta Industrial / Manufactura</option>
            <option value="retail">Comercio / Retail / Atención a Clientes</option>
          </select>
        </div>

        <h4 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary-light)', borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
          Políticas a Incluir
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {[
            { key: 'attendance', label: 'Política de Horario y Vacaciones' },
            { key: 'dressCode', label: 'Código de Vestimenta (Dresscode)' },
            { key: 'softwareUse', label: 'Política de TI e Informática' },
            { key: 'expenses', label: 'Política de Gastos e Insumos' },
            { key: 'security', label: 'Normas de Seguridad Industrial' },
          ].map((pol) => (
            <label key={pol.key} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.9rem' }}>
              <input
                type="checkbox"
                checked={policies[pol.key]}
                onChange={() => handlePolicyChange(pol.key)}
                style={{ accentColor: 'var(--secondary)', width: '16px', height: '16px' }}
              />
              <span style={{ color: 'var(--text-main)' }}>{pol.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* OUTLINE DISPLAY */}
      <div className="tool-output-card">
        <div className="tool-output-header" style={{ background: 'var(--primary)' }}>
          <div>
            <h3 style={{ color: '#fff' }}>Estructura de Manual Personalizada</h3>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
              {companyName} • {companyType === 'corporativo' ? 'Corporativo' : companyType === 'planta' ? 'Planta' : 'Retail'}
            </span>
          </div>
          <span style={{ fontSize: '1.8rem' }}>📖</span>
        </div>

        <div className="tool-output-body" style={{ maxHeight: '500px', overflowY: 'auto' }}>
          {outline.map((sec, sIdx) => (
            <div key={sIdx} className="roadmap-group" style={{ marginBottom: '2rem' }}>
              <h4 className="roadmap-title" style={{ fontSize: '1.05rem', color: 'var(--secondary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                {sec.title}
              </h4>
              <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                {sec.items.map((item, iIdx) => (
                  <li key={iIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
                    <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="action-row">
          <button
            className="btn btn-outline"
            onClick={handleCopyOutline}
            style={{ minWidth: '180px' }}
          >
            {copied ? '✓ ¡Copiado!' : '📋 Copiar Estructura'}
          </button>
          <a href="#contacto" className="btn btn-primary">
            🚀 Diseñar Manual con Talentoría
          </a>
        </div>
      </div>
    </div>
  );
}
