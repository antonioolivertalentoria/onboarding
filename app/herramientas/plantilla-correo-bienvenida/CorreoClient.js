'use client';
import { useState, useEffect } from 'react';

export default function CorreoClient() {
  const [hireName, setHireName] = useState('Sofía García');
  const [buddyName, setBuddyName] = useState('Carlos Mendoza');
  const [arrivalTime, setArrivalTime] = useState('09:00 AM');
  const [modality, setModality] = useState('remote');
  const [tone, setTone] = useState('warm');
  const [copied, setCopied] = useState(false);
  
  const [emailContent, setEmailContent] = useState({
    subject: '',
    body: '',
  });

  useEffect(() => {
    let subject = '';
    let body = '';

    const firstWord = hireName.split(' ')[0];

    if (tone === 'formal') {
      subject = `Bienvenida oficial a la organización — ${hireName}`;
      body = `Estimado(a) ${hireName},\n\n`;
      body += `Es un placer saludarle y, a la vez, confirmarle que todo se encuentra preparado para su incorporación oficial a nuestro equipo de trabajo el próximo primer día de labores.\n\n`;
      
      if (modality === 'remote') {
        body += `Le recordamos que sus actividades se desarrollarán bajo la modalidad 100% Remota (Home Office). La sesión de bienvenida oficial iniciará en punto de las ${arrivalTime} a través de la plataforma de videollamadas. Previamente, nuestro departamento de TI le compartirá de forma segura sus credenciales oficiales de acceso de red y VPN.\n\n`;
      } else if (modality === 'hybrid') {
        body += `Le confirmamos que su esquema laboral será Híbrido. Su incorporación inicial se llevará a cabo de manera presencial en nuestras oficinas corporativas a las ${arrivalTime}. En su primer día se le entregarán físicamente sus credenciales de acceso peatonal e informáticas, y coordinaremos su calendario semanal de home office.\n\n`;
      } else {
        body += `Su incorporación oficial se llevará a cabo de manera presencial en nuestras instalaciones generales a las ${arrivalTime}. En la recepción general le esperaremos para formalizar la firma de contrato, hacerle entrega de sus herramientas de trabajo físicas y realizar un recorrido por las oficinas.\n\n`;
      }

      body += `Adicionalmente, le informamos que se le ha asignado formalmente a ${buddyName} como su Buddy (mentor guía). Su Buddy se pondrá en contacto con usted durante sus primeras horas de labor para asistirle en su integración social y cultural con el resto del personal.\n\n`;
      body += `Agradecemos de antemano su profesionalidad y le deseamos el mayor de los éxitos en esta nueva etapa corporativa.\n\n`;
      body += `Atentamente,\n`;
      body += `Departamento de Atracción y Desarrollo de Talento\n`;
      body += `Con el respaldo estratégico de Talentoría`;

    } else if (tone === 'warm') {
      subject = `¡Bienvenido(a) al equipo, ${firstWord}! Ya estamos listos para tu llegada 🚀`;
      body = `¡Hola, ${firstWord}!\n\n`;
      body += `Esperamos que te encuentres muy bien y con tanta emoción como nosotros. Nos da una alegría enorme confirmarte que ya tenemos todo listo para tu primer día oficial en el equipo.\n\n`;

      if (modality === 'remote') {
        body += `Como tu posición será 100% Remota, iniciaremos tu bienvenida virtual en punto de las ${arrivalTime} a través del enlace de videollamada que recibirás en breve. Nuestro equipo de TI te enviará un correo previo con tus accesos seguros para que puedas ingresar sin contratiempos.\n\n`;
      } else if (modality === 'hybrid') {
        body += `Como tu esquema de trabajo será Híbrido, te esperamos con mucho gusto de forma presencial en las oficinas en tu primer día a las ${arrivalTime}. Haremos tu bienvenida formal, te entregaremos tus herramientas de trabajo y platicaremos sobre cómo coordinarás tus días remotos y presenciales.\n\n`;
      } else {
        body += `Te esperamos de forma presencial en las oficinas principales a las ${arrivalTime}. En la recepción te recibiremos con una gran sonrisa y tu kit oficial de bienvenida. Haremos un recorrido guiado para presentarte con todos y que conozcas tu nuevo espacio de trabajo.\n\n`;
      }

      body += `Para que nunca te sientas solo(a) en este inicio, te hemos asignado a un compañero guía de confianza. Su nombre es ${buddyName} y será tu "Buddy" oficial. Estará a tu lado para resolver cualquier duda cotidiana de la oficina, presentarte al equipo y platicar en un café virtual o físico.\n\n`;
      body += `¡Te deseamos el mejor de los éxitos, ${firstWord}! Estamos seguros de que lograremos grandes metas juntos.\n\n`;
      body += `Un abrazo fuerte,\n`;
      body += `El Equipo de Gestión Humana y Talento`;

    } else {
      // Dynamic / Informal Tone
      subject = `¡Ya es oficial! Todo listo para tu Día 1 en el equipo, ${firstWord} 🎉`;
      body = `¡Qué onda, ${firstWord}! 🔥\n\n`;
      body += `¡El momento llegó! Queremos darte la bienvenida oficial al equipo. En serio, nos emociona muchísimo que te unas a nosotros y ya queremos que empiece el Día 1 para hacer cosas increíbles juntos.\n\n`;

      if (modality === 'remote') {
        body += `Dado que rockearás en modalidad 100% Remota, nos conectaremos para tu onboarding digital en punto de las ${arrivalTime} en Zoom/Teams. Checa tu bandeja porque TI te mandará tus accesos de red y VPN un par de horas antes.\n\n`;
      } else if (modality === 'hybrid') {
        body += `Dado que estarás en un esquema Híbrido, te esperamos de forma presencial en la oficina para tu Día 1 a las ${arrivalTime}. Haremos tu inducción cultural, te entregaremos tu hardware y coordinaremos tus días de Home Office.\n\n`;
      } else {
        body += `Te esperamos de forma presencial en la oficina general a las ${arrivalTime}. Te recibiremos en recepción con tu kit de bienvenida y haremos un recorrido completo para presentarte a la banda del equipo directo.\n\n`;
      }

      body += `Para que no te sientas perdido(a) entre tantos canales y herramientas, te asignamos a ${buddyName} como tu "Buddy" (compañero guía). Será tu aliado de confianza para cualquier pregunta rápida de Slack o Teams, presentarte a todos y echar el chisme en un café de bienvenida.\n\n`;
      body += `¡Prepárate para divertirte y crear cosas geniales! ¡Bienvenido(a) a bordo, ${firstWord}!\n\n`;
      body += `¡Mucho éxito,\n`;
      body += `El Equipo de Cultura y Talento`;
    }

    setEmailContent({ subject, body });
  }, [hireName, buddyName, arrivalTime, modality, tone]);

  const handleCopyEmail = () => {
    let fullText = `Asunto: ${emailContent.subject}\n\n`;
    fullText += `-----------------------------------------\n\n`;
    fullText += emailContent.body;

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="tool-grid" id="correo-bienvenida">
      {/* CONTROLS */}
      <div className="tool-control-card">
        <span className="hero-badge" style={{ marginBottom: '1rem', background: 'var(--secondary-light)', color: 'var(--secondary)', border: 'none' }}>
          Configuración
        </span>
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>
          Datos de Bienvenida
        </h3>

        <div className="form-group">
          <label className="form-label" htmlFor="hire-name-input">Nombre del Colaborador</label>
          <input
            id="hire-name-input"
            type="text"
            className="form-input"
            value={hireName}
            onChange={(e) => setHireName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="buddy-name-input">Nombre del Buddy Asignado</label>
          <input
            id="buddy-name-input"
            type="text"
            className="form-input"
            value={buddyName}
            onChange={(e) => setBuddyName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="arrival-time-input">Hora de Entrada / Bienvenida</label>
          <input
            id="arrival-time-input"
            type="text"
            className="form-input"
            value={arrivalTime}
            placeholder="Ej: 09:00 AM"
            onChange={(e) => setArrivalTime(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="modality-select">Modalidad Laboral</label>
          <select
            id="modality-select"
            className="form-select"
            value={modality}
            onChange={(e) => setModality(e.target.value)}
          >
            <option value="remote">100% Remoto (Home Office)</option>
            <option value="hybrid">Esquema Híbrido (Mixto)</option>
            <option value="onsite">100% Presencial (Oficina/Planta)</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="tone-select">Tono del Mensaje</label>
          <select
            id="tone-select"
            className="form-select"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
          >
            <option value="formal">Formal y Corporativo (Usted)</option>
            <option value="warm">Cálido y Humano (Tú - Recomendado)</option>
            <option value="dynamic">Dinámico, Fresco e Informal (Tú)</option>
          </select>
        </div>
      </div>

      {/* OUTPUT BLOCK */}
      <div className="tool-output-card">
        <div className="tool-output-header" style={{ background: 'var(--primary)' }}>
          <div>
            <h3 style={{ color: '#fff' }}>Vista Previa de Correo</h3>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
              Tono: {tone === 'formal' ? 'Formal' : tone === 'warm' ? 'Cálido' : 'Dinámico'}
            </span>
          </div>
          <span style={{ fontSize: '1.8rem' }}>📧</span>
        </div>

        <div className="tool-output-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Asunto:</span>
            <div style={{ background: 'var(--bg-soft)', padding: '0.85rem 1.25rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', fontWeight: 600, color: 'var(--primary)' }}>
              {emailContent.subject}
            </div>
          </div>

          <div>
            <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Cuerpo del Correo:</span>
            <textarea
              readOnly
              value={emailContent.body}
              style={{
                width: '100%',
                height: '300px',
                background: 'white',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                padding: '1.25rem',
                fontFamily: 'var(--font-body)',
                fontSize: '0.92rem',
                color: 'var(--text-main)',
                lineHeight: '1.6',
                resize: 'none'
              }}
            />
          </div>
        </div>

        <div className="action-row">
          <button
            className="btn btn-outline"
            onClick={handleCopyEmail}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            {copied ? '✓ ¡Correo Copiado al Portapapeles!' : '📋 Copiar Asunto y Cuerpo de Correo'}
          </button>
        </div>
      </div>
    </div>
  );
}
