'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [nombre, setNombre] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [correo, setCorreo] = useState('');
  const [empleados, setEmpleados] = useState('1-15');
  const [mensaje, setMensaje] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulating API call
    setTimeout(() => {
      alert(`¡Muchas gracias por tu interés, ${nombre}! Un consultor especializado de Talentoría te contactará en el correo: ${correo} para diseñar tu programa de onboarding.`);
    }, 100);
  };

  if (submitted) {
    return (
      <div className="form-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <span style={{ fontSize: '3.5rem', display: 'block', marginBottom: '1.5rem' }}>🎉</span>
        <h3 style={{ color: 'var(--secondary)' }}>¡Solicitud Recibida!</h3>
        <p style={{ margin: '1rem 0 2rem 0', fontSize: '1rem', color: 'var(--text-muted)' }}>
          Hemos recibido tus datos con éxito. Un especialista de Talentoría analizará tu perfil y se pondrá en contacto contigo en menos de 24 horas hábiles.
        </p>
        <button 
          className="btn btn-outline" 
          onClick={() => {
            setNombre('');
            setEmpresa('');
            setCorreo('');
            setEmpleados('1-15');
            setMensaje('');
            setSubmitted(false);
          }}
          style={{ width: '100%' }}
        >
          Enviar Otra Solicitud
        </button>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h3>Solicitar Cotización de Onboarding</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="nombre-input">Nombre Completo</label>
          <input 
            type="text" 
            id="nombre-input" 
            className="form-input" 
            placeholder="Ej. Carlos García" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required 
          />
        </div>
        
        <div className="form-group">
          <label className="form-label" htmlFor="empresa-input">Empresa</label>
          <input 
            type="text" 
            id="empresa-input" 
            className="form-input" 
            placeholder="Ej. Katapult Digital" 
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            required 
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="correo-input">Correo Corporativo</label>
          <input 
            type="email" 
            id="correo-input" 
            className="form-input" 
            placeholder="carlos@empresa.com" 
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required 
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="empleados-select">Número de Colaboradores</label>
          <select 
            id="empleados-select" 
            className="form-select"
            value={empleados}
            onChange={(e) => setEmpleados(e.target.value)}
          >
            <option value="1-15">1 a 15 empleados</option>
            <option value="16-50">16 a 50 empleados</option>
            <option value="51-200">51 a 200 empleados</option>
            <option value="200+">Más de 200 empleados</option>
          </select>
        </div>

        <div className="form-group" style={{ marginBottom: '2rem' }}>
          <label className="form-label" htmlFor="mensaje-textarea">Mensaje / Requerimiento específico</label>
          <textarea 
            id="mensaje-textarea" 
            className="form-input" 
            style={{ minHeight: '100px', resize: 'vertical' }} 
            placeholder="¿Qué necesitas solucionar en tu inducción actual?" 
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Enviar Datos de Contacto
        </button>
      </form>
    </div>
  );
}
