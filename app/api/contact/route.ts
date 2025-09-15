import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, workEmail, company, roleTitle, outcomeQuestion, language = 'en' } = body;

    // Basic validation
    if (!fullName || !workEmail || !outcomeQuestion) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workEmail)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create transporter - Using Gmail SMTP
    // You'll need to set up environment variables for this
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'your-smtp-user@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password',
      },
    });

    // Prepare email content based on language
    const isSpanish = language === 'es';
    
    const subject = isSpanish 
      ? `Nueva consulta de ${fullName} - Candes.dev`
      : `New Inquiry from ${fullName} - Candes.dev`;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #f8f9fa; padding: 20px; border-radius: 0 0 8px 8px; }
          .field { margin-bottom: 15px; }
          .field-label { font-weight: 600; color: #495057; margin-bottom: 5px; }
          .field-value { background: white; padding: 10px; border-radius: 4px; border: 1px solid #dee2e6; }
          .outcome { background: #e3f2fd; border-left: 4px solid #2196f3; padding: 15px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #6c757d; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🚀 ${isSpanish ? 'Nueva Consulta' : 'New Inquiry'} - Candes.dev</h2>
            <p>${isSpanish ? 'Potencial cliente interesado en servicios FDE' : 'Potential client interested in FDE services'}</p>
          </div>
          
          <div class="content">
            <div class="field">
              <div class="field-label">${isSpanish ? 'Nombre Completo' : 'Full Name'}:</div>
              <div class="field-value">${fullName}</div>
            </div>
            
            <div class="field">
              <div class="field-label">${isSpanish ? 'Email de Trabajo' : 'Work Email'}:</div>
              <div class="field-value"><a href="mailto:${workEmail}">${workEmail}</a></div>
            </div>
            
            ${company ? `
            <div class="field">
              <div class="field-label">${isSpanish ? 'Empresa' : 'Company'}:</div>
              <div class="field-value">${company}</div>
            </div>
            ` : ''}
            
            ${roleTitle ? `
            <div class="field">
              <div class="field-label">${isSpanish ? 'Rol / Título' : 'Role / Title'}:</div>
              <div class="field-value">${roleTitle}</div>
            </div>
            ` : ''}
            
            <div class="outcome">
              <div class="field-label">${isSpanish ? 'Resultado Objetivo (6-12 semanas)' : 'Target Outcome (6-12 weeks)'}:</div>
              <div class="field-value" style="background: white; white-space: pre-wrap;">${outcomeQuestion}</div>
            </div>
            
            <div style="background: #f1f3f4; padding: 15px; border-radius: 4px; margin-top: 20px;">
              <h4 style="margin: 0 0 10px 0;">${isSpanish ? '📋 Próximos Pasos Recomendados' : '📋 Recommended Next Steps'}:</h4>
              <ul style="margin: 0; padding-left: 20px;">
                <li>${isSpanish ? 'Responder dentro de 24 horas con disponibilidad para llamada de 30 min' : 'Respond within 24 hours with availability for 30-min call'}</li>
                <li>${isSpanish ? 'Preparar preguntas de descubrimiento sobre su entorno tecnológico actual' : 'Prepare discovery questions about their current tech environment'}</li>
                <li>${isSpanish ? 'Enviar información sobre casos de estudio relevantes' : 'Send information about relevant case studies'}</li>
                <li>${isSpanish ? 'Programar sprint de alcance si hay buen ajuste' : 'Schedule scoping sprint if good fit'}</li>
              </ul>
            </div>
          </div>
          
          <div class="footer">
            <p>${isSpanish ? 'Enviado desde' : 'Sent from'} <strong>candes.dev</strong> | ${new Date().toLocaleString()}</p>
            <p>${isSpanish ? 'Idioma del formulario' : 'Form language'}: ${isSpanish ? 'Español' : 'English'}</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const textContent = `
${isSpanish ? 'Nueva Consulta' : 'New Inquiry'} - Candes.dev

${isSpanish ? 'Nombre Completo' : 'Full Name'}: ${fullName}
${isSpanish ? 'Email de Trabajo' : 'Work Email'}: ${workEmail}
${company ? `${isSpanish ? 'Empresa' : 'Company'}: ${company}` : ''}
${roleTitle ? `${isSpanish ? 'Rol / Título' : 'Role / Title'}: ${roleTitle}` : ''}

${isSpanish ? 'Resultado Objetivo (6-12 semanas)' : 'Target Outcome (6-12 weeks)'}:
${outcomeQuestion}

${isSpanish ? 'Enviado desde candes.dev' : 'Sent from candes.dev'} | ${new Date().toLocaleString()}
    `;

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'noreply@candes.dev',
      to: 'jogule+candes@gmail.com',
      subject: subject,
      text: textContent,
      html: htmlContent,
    });

    // Send confirmation email to the client
    const confirmationSubject = isSpanish 
      ? 'Consulta recibida - Te contactaremos pronto | Candes.dev'
      : 'Inquiry received - We\'ll be in touch soon | Candes.dev';

    const confirmationHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
          .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px; }
          .highlight { background: #e3f2fd; padding: 15px; border-radius: 4px; border-left: 4px solid #2196f3; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>${isSpanish ? '¡Gracias por tu consulta!' : 'Thank you for your inquiry!'}</h2>
            <p>candes<span style="color: #ffd700;">.dev</span></p>
          </div>
          
          <div class="content">
            <p>${isSpanish ? 'Hola' : 'Hello'} ${fullName},</p>
            
            <p>${isSpanish 
              ? 'Hemos recibido tu consulta y apreciamos tu interés en nuestros servicios de Forward Deployed Engineers.' 
              : 'We\'ve received your inquiry and appreciate your interest in our Forward Deployed Engineers services.'}</p>
            
            <div class="highlight">
              <h4>${isSpanish ? '📅 Qué esperar a continuación:' : '📅 What to expect next:'}</h4>
              <ul>
                <li>${isSpanish ? 'Responderemos dentro de 24 horas' : 'We\'ll respond within 24 hours'}</li>
                <li>${isSpanish ? 'Programaremos una llamada de 30 minutos para alinearnos en objetivos' : 'We\'ll schedule a 30-minute call to align on objectives'}</li>
                <li>${isSpanish ? 'Si hay buen ajuste, propondremos un sprint de alcance (1-2 semanas)' : 'If there\'s a good fit, we\'ll propose a scoping sprint (1-2 weeks)'}</li>
              </ul>
            </div>
            
            <p>${isSpanish 
              ? 'Mientras tanto, no dudes en revisar algunos de nuestros casos de estudio en nuestro sitio web.' 
              : 'In the meantime, feel free to review some of our case studies on our website.'}</p>
            
            <p>${isSpanish ? 'Saludos cordiales,' : 'Best regards,'}<br>
            <strong>The Candes.dev Team</strong></p>
          </div>
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'hello@candes.dev',
      to: workEmail,
      subject: confirmationSubject,
      html: confirmationHtml,
    });

    return NextResponse.json(
      { 
        message: isSpanish ? 'Consulta enviada exitosamente' : 'Inquiry sent successfully',
        success: true 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send inquiry' },
      { status: 500 }
    );
  }
}
