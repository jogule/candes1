"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return getTranslation(key, language);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Translation helper function
function getTranslation(key: string, lang: Language): string {
  const translations = getTranslations();
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return typeof value === 'string' ? value : key;
}

// Translations data
function getTranslations() {
  return {
    en: {
      nav: {
        howItWorks: "How it works",
        whyUs: "Why us",
        pricing: "Pricing",
        faq: "FAQ",
        contact: "Contact",
        bookConsultation: "Book a Consultation"
      },
      hero: {
        eyebrow: "Engineer‑led deployments, not consulting theater",
        title: "Forward Deployed Engineers — as a Service",
        subtitle: "We embed elite engineers inside your team to take AI and complex integrations from pilot purgatory to production — fast. Outcome‑based, compliance‑ready, and battle‑tested.",
        startCta: "Start in 7 days",
        seeHowCta: "See how it works",
        outcomeBasedSows: "Outcome‑based SOWs",
        securityCompliance: "Security & compliance ready",
        weeksNotMonths: "Weeks, not months",
        deploymentFlywheel: "Deployment Flywheel",
        assess: "Assess",
        assessDesc: "Scope, risks, ROI",
        embed: "Embed",
        embedDesc: "Pod joins your team",
        deploy: "Deploy",
        deployDesc: "Ship to production",
        evolve: "Evolve",
        evolveDesc: "Playbooks & accelerators",
        cycleBenefits: "Every cycle leaves behind reusable SDKs, connectors, eval rigs, and compliance templates."
      },
      value: {
        eyebrow: "Why candes.dev",
        title: "Engineers who ship. Frameworks that scale.",
        subtitle: "We're not staff aug. We own outcomes and leave you stronger with reusable assets and playbooks.",
        engineerFirst: "Engineer‑first",
        engineerFirstDesc: "Senior FDEs embed with your team and ship production code, not slideware.",
        outcomeBased: "Outcome‑based",
        outcomeBasedDesc: "Charters tied to metrics (time‑to‑prod, ARR unlocked, error reduction).",
        complianceReady: "Compliance‑ready",
        complianceReadyDesc: "Prebuilt artifacts for SOC2/GDPR/HIPAA speed up approvals.",
        weeksNotMonths: "Weeks, not months",
        weeksNotMonthsDesc: "Accelerators cut cycle time 40–70% vs bespoke builds.",
        accelerators: "Accelerators",
        acceleratorsDesc: "Connectors, eval rigs, and wrappers you keep after we leave.",
        playbooks: "Playbooks",
        playbooksDesc: "A living knowledge base from dozens of deployments."
      },
      how: {
        eyebrow: "Process",
        title: "How it works",
        subtitle: "A four‑step framework designed to avoid pilot purgatory and get to production.",
        step1Title: "Assess",
        step1Desc: "1–2 week scoping sprint; environment map; risks & ROI; success metrics.",
        step2Title: "Embed", 
        step2Desc: "Pod joins your rituals and repos with autonomy, backed by exec sponsorship.",
        step3Title: "Deploy",
        step3Desc: "Prototype → staging → prod. Eval harness, monitoring, handover training.",
        step4Title: "Evolve",
        step4Desc: "We leave behind SDKs, connectors, and a runbook. Optional retainer for scale."
      },
      pricing: {
        eyebrow: "Pricing",
        title: "Choose the engagement that fits",
        subtitle: "Transparent. Outcome‑aligned. Scale up or down by pod.",
        sprint: "Sprint",
        sprintPrice: "$25k",
        sprintPeriod: "/ 2 weeks",
        sprintBlurb: "Assessment & pilot‑to‑prod plan with quick wins.",
        sprintFeature1: "Discovery & risk map",
        sprintFeature2: "Target architecture", 
        sprintFeature3: "Fast prototype & demo",
        podRetainer: "Pod Retainer",
        podRetainerPrice: "$75k",
        podRetainerPeriod: "/ month",
        podRetainerBlurb: "2–4 FDEs embedded. Our most popular.",
        podRetainerFeature1: "Outcome‑based charter",
        podRetainerFeature2: "Weekly demos",
        podRetainerFeature3: "Accelerators included",
        outcome: "Outcome",
        outcomePrice: "Custom",
        outcomePeriod: "",
        outcomeBlurb: "Fixed‑scope, fixed‑outcome projects.",
        outcomeFeature1: "SLA & milestones",
        outcomeFeature2: "Dedicated lead FDE",
        outcomeFeature3: "Runbook & training",
        mostPopular: "Most Popular",
        getStarted: "Get started"
      },
      faq: {
        eyebrow: "FAQ",
        title: "Common questions",
        q1: "How is this different from staff augmentation?",
        a1: "We sell outcomes, not hours. Pods operate with a charter, bring accelerators, and own production deployment end‑to‑end.",
        q2: "How do you avoid internal bureaucracy?",
        a2: "Executive sponsorship, outcome reviews instead of timesheets, fast‑lane access for security/compliance, and weekly demos over status reports.",
        q3: "What do we keep after you leave?",
        a3: "Deployed systems, connectors/SDKs, evaluation harness, and a runbook with training.",
        q4: "How quickly can you start?",
        a4: "Typically within 7–14 days after the scoping sprint and access prerequisites are complete."
      },
      contact: {
        eyebrow: "Get started",
        title: "Book a consultation", 
        subtitle: "Tell us about your goals. We'll respond within 24 hours with next steps and a proposed start date.",
        fullName: "Full name",
        workEmail: "Work email",
        company: "Company",
        roleTitle: "Role / Title",
        outcomeQuestion: "What outcome are you aiming for in the next 6–12 weeks?",
        sendInquiry: "Send inquiry",
        whatToExpect: "What to expect",
        expect1: "A 30‑min call to align on outcomes and constraints",
        expect2: "Scoping sprint (1–2 weeks) to de‑risk and plan",
        expect3: "Pod start within 7–14 days of access readiness",
        securityComplianceTitle: "Security & Compliance",
        securityComplianceDesc: "We work within your repos and cloud accounts. NDAs by default. SOC2/GDPR/HIPAA templates available to accelerate reviews."
      },
      footer: {
        copyright: "© {year} candes.dev — Forward Deployed Engineers as a Service",
        privacy: "Privacy",
        terms: "Terms",
        contact: "Contact"
      },
      trust: {
        logo0: "Your Logo",
        logo1: "Lighthouse", 
        logo2: "Series B",
        logo3: "Enterprise",
        logo4: "Regulated"
      }
    },
    es: {
      nav: {
        howItWorks: "Cómo funciona",
        whyUs: "Por qué nosotros",
        pricing: "Precios",
        faq: "Preguntas frecuentes",
        contact: "Contacto",
        bookConsultation: "Reservar consulta"
      },
      hero: {
        eyebrow: "Despliegues dirigidos por ingenieros, no teatro de consultoría",
        title: "Ingenieros Desplegados Avanzados — como Servicio",
        subtitle: "Integramos ingenieros élite dentro de tu equipo para llevar IA e integraciones complejas del purgatorio piloto a producción — rápido. Basado en resultados, listo para cumplimiento, y probado en batalla.",
        startCta: "Comenzar en 7 días",
        seeHowCta: "Ver cómo funciona",
        outcomeBasedSows: "SOWs basados en resultados",
        securityCompliance: "Seguridad y cumplimiento listo",
        weeksNotMonths: "Semanas, no meses",
        deploymentFlywheel: "Volante de despliegue",
        assess: "Evaluar",
        assessDesc: "Alcance, riesgos, ROI",
        embed: "Integrar",
        embedDesc: "El pod se une a tu equipo",
        deploy: "Desplegar",
        deployDesc: "Enviar a producción",
        evolve: "Evolucionar",
        evolveDesc: "Manuales y aceleradores",
        cycleBenefits: "Cada ciclo deja atrás SDKs reutilizables, conectores, plataformas de evaluación, y plantillas de cumplimiento."
      },
      value: {
        eyebrow: "Por qué candes.dev",
        title: "Ingenieros que entregan. Marcos que escalan.",
        subtitle: "No somos staff aug. Somos dueños de los resultados y te dejamos más fuerte con activos reutilizables y manuales.",
        engineerFirst: "Primero el ingeniero",
        engineerFirstDesc: "FDEs senior se integran con tu equipo y entregan código de producción, no presentaciones.",
        outcomeBased: "Basado en resultados",
        outcomeBasedDesc: "Estatutos vinculados a métricas (tiempo a producción, ARR desbloqueado, reducción de errores).",
        complianceReady: "Listo para cumplimiento",
        complianceReadyDesc: "Artefactos prehechos para SOC2/GDPR/HIPAA aceleran aprobaciones.",
        weeksNotMonths: "Semanas, no meses",
        weeksNotMonthsDesc: "Los aceleradores reducen el tiempo de ciclo 40–70% vs construcciones personalizadas.",
        accelerators: "Aceleradores",
        acceleratorsDesc: "Conectores, plataformas de evaluación, y wrappers que conservas después de que nos vamos.",
        playbooks: "Manuales",
        playbooksDesc: "Una base de conocimiento viva de docenas de despliegues."
      },
      how: {
        eyebrow: "Proceso",
        title: "Cómo funciona",
        subtitle: "Un marco de cuatro pasos diseñado para evitar el purgatorio piloto y llegar a producción.",
        step1Title: "Evaluar",
        step1Desc: "Sprint de alcance de 1–2 semanas; mapa de entorno; riesgos y ROI; métricas de éxito.",
        step2Title: "Integrar",
        step2Desc: "El pod se une a tus rituales y repos con autonomía, respaldado por patrocinio ejecutivo.",
        step3Title: "Desplegar",
        step3Desc: "Prototipo → staging → prod. Arnés de evaluación, monitoreo, entrenamiento de traspaso.",
        step4Title: "Evolucionar",
        step4Desc: "Dejamos atrás SDKs, conectores, y un manual. Contrato opcional para escalar."
      },
      pricing: {
        eyebrow: "Precios",
        title: "Elige el compromiso que se ajuste",
        subtitle: "Transparente. Alineado con resultados. Escala hacia arriba o abajo por pod.",
        sprint: "Sprint",
        sprintPrice: "$25k",
        sprintPeriod: "/ 2 semanas",
        sprintBlurb: "Evaluación y plan piloto a producción con victorias rápidas.",
        sprintFeature1: "Mapa de descubrimiento y riesgos",
        sprintFeature2: "Arquitectura objetivo",
        sprintFeature3: "Prototipo rápido y demo",
        podRetainer: "Contrato Pod",
        podRetainerPrice: "$75k",
        podRetainerPeriod: "/ mes",
        podRetainerBlurb: "2–4 FDEs integrados. Nuestro más popular.",
        podRetainerFeature1: "Estatuto basado en resultados",
        podRetainerFeature2: "Demos semanales",
        podRetainerFeature3: "Aceleradores incluidos",
        outcome: "Resultado",
        outcomePrice: "Personalizado",
        outcomePeriod: "",
        outcomeBlurb: "Proyectos de alcance fijo, resultado fijo.",
        outcomeFeature1: "SLA e hitos",
        outcomeFeature2: "FDE líder dedicado",
        outcomeFeature3: "Manual y entrenamiento",
        mostPopular: "Más Popular",
        getStarted: "Comenzar"
      },
      faq: {
        eyebrow: "Preguntas frecuentes",
        title: "Preguntas comunes",
        q1: "¿Cómo es esto diferente del aumento de personal?",
        a1: "Vendemos resultados, no horas. Los pods operan con un estatuto, traen aceleradores, y son dueños del despliegue de producción de extremo a extremo.",
        q2: "¿Cómo evitan la burocracia interna?",
        a2: "Patrocinio ejecutivo, revisiones de resultados en lugar de hojas de tiempo, acceso de carril rápido para seguridad/cumplimiento, y demos semanales sobre informes de estado.",
        q3: "¿Qué conservamos después de que se vayan?",
        a3: "Sistemas desplegados, conectores/SDKs, arnés de evaluación, y un manual con entrenamiento.",
        q4: "¿Qué tan rápido pueden comenzar?",
        a4: "Típicamente dentro de 7–14 días después de que el sprint de alcance y los prerequisitos de acceso estén completos."
      },
      contact: {
        eyebrow: "Comenzar",
        title: "Reservar una consulta",
        subtitle: "Cuéntanos sobre tus objetivos. Responderemos dentro de 24 horas con próximos pasos y una fecha de inicio propuesta.",
        fullName: "Nombre completo",
        workEmail: "Email de trabajo",
        company: "Empresa",
        roleTitle: "Rol / Título",
        outcomeQuestion: "¿Qué resultado buscas lograr en las próximas 6–12 semanas?",
        sendInquiry: "Enviar consulta",
        whatToExpect: "Qué esperar",
        expect1: "Una llamada de 30 min para alinear resultados y restricciones",
        expect2: "Sprint de alcance (1–2 semanas) para reducir riesgo y planificar",
        expect3: "Inicio del pod dentro de 7–14 días de preparación de acceso",
        securityComplianceTitle: "Seguridad y Cumplimiento",
        securityComplianceDesc: "Trabajamos dentro de tus repos y cuentas de nube. NDAs por defecto. Plantillas SOC2/GDPR/HIPAA disponibles para acelerar revisiones."
      },
      footer: {
        copyright: "© {year} candes.dev — Ingenieros Desplegados Avanzados como Servicio",
        privacy: "Privacidad",
        terms: "Términos",
        contact: "Contacto"
      },
      trust: {
        logo0: "Tu Logo",
        logo1: "Lighthouse",
        logo2: "Serie B", 
        logo3: "Enterprise",
        logo4: "Regulado"
      }
    }
  };
}
