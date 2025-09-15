// Development version of contact route that logs emails instead of sending them
// Rename this file to route.ts to use during development/testing
import { NextRequest, NextResponse } from 'next/server';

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

    // Prepare email content based on language
    const isSpanish = language === 'es';
    
    const subject = isSpanish 
      ? `Nueva consulta de ${fullName} - Candes.dev`
      : `New Inquiry from ${fullName} - Candes.dev`;

    // Log the email content instead of sending (for development)
    console.log('\n=== EMAIL WOULD BE SENT ===');
    console.log('To: jogule+candes@gmail.com');
    console.log('Subject:', subject);
    console.log('Content:');
    console.log('---');
    console.log(`${isSpanish ? 'Nombre Completo' : 'Full Name'}: ${fullName}`);
    console.log(`${isSpanish ? 'Email de Trabajo' : 'Work Email'}: ${workEmail}`);
    if (company) console.log(`${isSpanish ? 'Empresa' : 'Company'}: ${company}`);
    if (roleTitle) console.log(`${isSpanish ? 'Rol / Título' : 'Role / Title'}: ${roleTitle}`);
    console.log(`${isSpanish ? 'Resultado Objetivo' : 'Target Outcome'}:`);
    console.log(outcomeQuestion);
    console.log('---');
    console.log('=== END EMAIL ===\n');

    // Log confirmation email
    console.log('=== CONFIRMATION EMAIL WOULD BE SENT ===');
    console.log('To:', workEmail);
    console.log('Subject:', isSpanish 
      ? 'Consulta recibida - Te contactaremos pronto | Candes.dev'
      : 'Inquiry received - We\'ll be in touch soon | Candes.dev');
    console.log('=== END CONFIRMATION EMAIL ===\n');

    return NextResponse.json(
      { 
        message: isSpanish ? 'Consulta enviada exitosamente (modo desarrollo)' : 'Inquiry sent successfully (dev mode)',
        success: true 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error processing form:', error);
    return NextResponse.json(
      { error: 'Failed to process inquiry' },
      { status: 500 }
    );
  }
}
