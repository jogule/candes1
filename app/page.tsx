"use client";

import React from "react";
// import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, Rocket, Timer, Workflow, Users2, Cpu, Waypoints, Sparkles, BookOpen, ClipboardCheck, FileCode, Mail, Phone, Languages, Loader2, Send, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useLanguage } from "../lib/language-context";
import { ProfessionalImage, TechImages, ImageConfigs } from "../components/ui/professional-image";
import { useContactForm } from "../lib/use-contact-form";

// --- Utility ---
const SectionTitle: React.FC<{eyebrow: string; title: string; subtitle?: string}> = ({ eyebrow, title, subtitle }) => (
  <div className="mx-auto max-w-3xl text-center mb-10">
    <p className="text-xs tracking-widest uppercase text-muted-foreground">{eyebrow}</p>
    <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-2">{title}</h2>
    {subtitle && <p className="text-muted-foreground mt-3 leading-relaxed">{subtitle}</p>}
  </div>
);

const Pill: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground bg-background/60 backdrop-blur">{children}</span>
);

// --- Nav ---
const Nav: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };
  
  return (
    <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 md:px-6 h-14 flex items-center justify-between">
        <a href="#" className="font-semibold text-lg tracking-tight">candes<span className="text-primary">.dev</span></a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#how" className="hover:text-primary">{t('nav.howItWorks')}</a>
          <a href="#value" className="hover:text-primary">{t('nav.whyUs')}</a>
          <a href="#pricing" className="hover:text-primary">{t('nav.pricing')}</a>
          <a href="#faq" className="hover:text-primary">{t('nav.faq')}</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={toggleLanguage}
            className="hidden sm:inline-flex"
          >
            <Languages className="h-4 w-4 mr-2" />
            {language.toUpperCase()}
          </Button>
          <Button variant="ghost" asChild className="hidden md:inline-flex"><a href="#contact">{t('nav.contact')}</a></Button>
          <Button asChild><a href="#contact">{t('nav.bookConsultation')} <ArrowRight className="ml-2 h-4 w-4" /></a></Button>
        </div>
      </div>
    </header>
  );
};

// --- Hero ---
const Hero: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-background to-background" />
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div>
              <Pill>
                <Sparkles className="h-4 w-4" /> {t('hero.eyebrow')}
              </Pill>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mt-4">{t('hero.title')}</h1>
              <p className="text-muted-foreground mt-4 text-lg leading-relaxed">{t('hero.subtitle')}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <a href="#contact">{t('hero.startCta')} <ArrowRight className="ml-2 h-4 w-4"/></a>
                </Button>
                <Button variant="secondary" size="lg" asChild>
                  <a href="#how">{t('hero.seeHowCta')}</a>
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center"><CheckCircle2 className="mr-2 h-4 w-4"/> {t('hero.outcomeBasedSows')}</span>
                <span className="inline-flex items-center"><Shield className="mr-2 h-4 w-4"/> {t('hero.securityCompliance')}</span>
                <span className="inline-flex items-center"><Timer className="mr-2 h-4 w-4"/> {t('hero.weeksNotMonths')}</span>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            {/* Hero Image */}
            <ProfessionalImage
              unsplashId={TechImages.teamCollaboration}
              alt="Professional engineering team collaborating on advanced technology projects"
              {...ImageConfigs.hero}
              priority
              className="rounded-2xl shadow-2xl border border-primary/10"
            />
            
            {/* Deployment Flywheel Card */}
            <Card className="shadow-xl border-primary/20 backdrop-blur-sm bg-background/95">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Workflow className="h-5 w-5 text-primary" />
                  {t('hero.deploymentFlywheel')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {icon:Workflow,labelKey:"hero.assess",descKey:"hero.assessDesc"},
                    {icon:Users2,labelKey:"hero.embed",descKey:"hero.embedDesc"},
                    {icon:Rocket,labelKey:"hero.deploy",descKey:"hero.deployDesc"},
                    {icon:Waypoints,labelKey:"hero.evolve",descKey:"hero.evolveDesc"}
                  ].map((s,idx)=> (
                    <li key={idx} className="p-4 rounded-xl border bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        {React.createElement(s.icon, {className:"h-5 w-5 text-primary"})}
                        <span className="font-medium">{t(s.labelKey)}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{t(s.descKey)}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
                  <p className="text-sm text-muted-foreground">
                    <Sparkles className="h-4 w-4 text-primary inline mr-2" />
                    {t('hero.cycleBenefits')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Trust Bar ---
const TrustBar: React.FC = () => {
  const { t } = useLanguage();
  
  const clientImages = [
    "photo-1560472354-b33ff0c44a43", // Professional meeting
    "photo-1552664730-d307ca884978", // Business presentation  
    "photo-1497366216548-37526070297c", // Modern office
    "photo-1556761175-b413da4baf72", // Consultation
    "photo-1454165804606-c3d57bc86b40"  // Strategy
  ];
  
  return (
    <section className="py-12 border-t border-b bg-gradient-to-r from-muted/20 via-muted/30 to-muted/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] animate-pulse" />
      
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Trusted by Industry Leaders</p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4" />
            <span>Enterprise-grade security & compliance</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="group relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-background/50 backdrop-blur border border-muted hover:border-primary/20 transition-all">
                <ProfessionalImage
                  unsplashId={clientImages[i]}
                  alt={`${t(`trust.logo${i}`)} - Professional technology consulting`}
                  width={200}
                  height={150}
                  className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-primary mb-1">{t(`trust.logo${i}`)}</div>
                    <div className="text-xs text-muted-foreground">Success Story</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Stats row */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { number: "50+", label: "Projects Deployed" },
            { number: "95%", label: "Success Rate" },
            { number: "<30", label: "Days to Production" },
            { number: "24/7", label: "Expert Support" }
          ].map((stat, i) => (
            <div key={i} className="text-center p-4 rounded-lg bg-background/30 backdrop-blur-sm border border-muted">
              <div className="text-2xl font-bold text-primary">{stat.number}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Value ---
const Value: React.FC = () => {
  const { t } = useLanguage();
  
  const valueImages = [
    TechImages.engineersWorking,
    TechImages.businessMeeting,
    TechImages.serverRoom,
    TechImages.codingTeam,
    TechImages.digitalTransformation,
    TechImages.strategy
  ];
  
  return (
    <section id="value" className="py-16 md:py-24 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
      
      <div className="mx-auto max-w-6xl px-4 md:px-6 relative">
        <SectionTitle 
          eyebrow={t('value.eyebrow')} 
          title={t('value.title')} 
          subtitle={t('value.subtitle')} 
        />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon:Cpu, titleKey:"value.engineerFirst", descKey:"value.engineerFirstDesc" },
            { icon:ClipboardCheck, titleKey:"value.outcomeBased", descKey:"value.outcomeBasedDesc" },
            { icon:Shield, titleKey:"value.complianceReady", descKey:"value.complianceReadyDesc" },
            { icon:Timer, titleKey:"value.weeksNotMonths", descKey:"value.weeksNotMonthsDesc" },
            { icon:FileCode, titleKey:"value.accelerators", descKey:"value.acceleratorsDesc" },
            { icon:BookOpen, titleKey:"value.playbooks", descKey:"value.playbooksDesc" },
          ].map((b, i) => (
            <Card key={i} className="h-full group hover:shadow-xl transition-all duration-300 bg-background/80 backdrop-blur-sm border-muted">
              <CardContent className="p-6 relative overflow-hidden">
                {/* Background image for each card */}
                <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
                  <ProfessionalImage
                    unsplashId={valueImages[i]}
                    alt={`Background image for ${t(b.titleKey)}`}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="relative z-10">
                  <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                    {React.createElement(b.icon, {className:"h-6 w-6 text-primary"})}
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{t(b.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t(b.descKey)}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Additional visual element */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            <span>{t('hero.outcomeBasedSows')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- How it works ---
const How: React.FC = () => {
  const { t } = useLanguage();
  
  const processIcons = [Workflow, Users2, Rocket, Waypoints];
  const processImages = [
    TechImages.strategy,
    TechImages.teamCollaboration,
    TechImages.serverRoom,
    TechImages.digitalTransformation
  ];
  
  return (
    <section id="how" className="py-16 md:py-24 border-t relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-5">
        <ProfessionalImage
          unsplashId={TechImages.officeSpace}
          alt="Modern technology office space"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="mx-auto max-w-6xl px-4 md:px-6 relative z-10">
        <SectionTitle 
          eyebrow={t('how.eyebrow')} 
          title={t('how.title')} 
          subtitle={t('how.subtitle')} 
        />
        
        {/* Process visualization */}
        <div className="mb-12 hidden md:block">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              {processIcons.map((Icon, i) => (
                <React.Fragment key={i}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-xs text-muted-foreground">Step {i + 1}</div>
                  </div>
                  {i < processIcons.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-muted-foreground" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "01", titleKey: "how.step1Title", descKey: "how.step1Desc" },
            { step: "02", titleKey: "how.step2Title", descKey: "how.step2Desc" },
            { step: "03", titleKey: "how.step3Title", descKey: "how.step3Desc" },
            { step: "04", titleKey: "how.step4Title", descKey: "how.step4Desc" },
          ].map((s, i) => {
            const Icon = processIcons[i];
            return (
              <Card key={i} className="group hover:shadow-xl transition-all duration-300 border-muted hover:border-primary/20">
                <CardContent className="p-6 relative overflow-hidden">
                  {/* Background image for each step */}
                  <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
                    <ProfessionalImage
                      unsplashId={processImages[i]}
                      alt={`${t(s.titleKey)} process illustration`}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">{s.step}</div>
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{t(s.titleKey)}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{t(s.descKey)}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Call to action */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 p-6 rounded-2xl bg-primary/5 border border-primary/10">
            <div className="p-3 rounded-full bg-primary/20">
              <Timer className="w-6 h-6 text-primary" />
            </div>
            <div className="text-left">
              <div className="font-semibold text-lg">{t('hero.weeksNotMonths')}</div>
              <div className="text-sm text-muted-foreground">From assessment to production deployment</div>
            </div>
            <Button size="lg" asChild>
              <a href="#contact">
                {t('hero.startCta')} <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Pricing ---
const Pricing: React.FC = () => {
  const { t } = useLanguage();
  
  const pricingPlans = [
    {
      nameKey: "pricing.sprint",
      priceKey: "pricing.sprintPrice",
      periodKey: "pricing.sprintPeriod",
      blurbKey: "pricing.sprintBlurb",
      featureKeys: ["pricing.sprintFeature1", "pricing.sprintFeature2", "pricing.sprintFeature3"]
    },
    {
      nameKey: "pricing.podRetainer",
      priceKey: "pricing.podRetainerPrice",
      periodKey: "pricing.podRetainerPeriod",
      blurbKey: "pricing.podRetainerBlurb",
      featureKeys: ["pricing.podRetainerFeature1", "pricing.podRetainerFeature2", "pricing.podRetainerFeature3"]
    },
    {
      nameKey: "pricing.outcome",
      priceKey: "pricing.outcomePrice",
      periodKey: "pricing.outcomePeriod",
      blurbKey: "pricing.outcomeBlurb",
      featureKeys: ["pricing.outcomeFeature1", "pricing.outcomeFeature2", "pricing.outcomeFeature3"]
    }
  ];
  
  return (
    <section id="pricing" className="py-16 md:py-24 border-t">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionTitle 
          eyebrow={t('pricing.eyebrow')} 
          title={t('pricing.title')} 
          subtitle={t('pricing.subtitle')} 
        />
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {pricingPlans.map((p, i) => (
            <Card key={i} className={i===1?"border-primary shadow-lg":undefined}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{t(p.nameKey)}</span>
                  {i===1 && <Pill>{t('pricing.mostPopular')}</Pill>}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-semibold">
                  {t(p.priceKey)}<span className="text-base font-normal text-muted-foreground">{t(p.periodKey)}</span>
                </div>
                <p className="text-sm text-muted-foreground">{t(p.blurbKey)}</p>
                <ul className="space-y-2 text-sm">
                  {p.featureKeys.map((fKey, j)=> (
                    <li key={j} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5"/>
                      <span>{t(fKey)}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" asChild>
                  <a href="#contact">{t('pricing.getStarted')}</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- FAQ ---
const FAQ: React.FC = () => {
  const { t } = useLanguage();
  
  const faqItems = [
    { qKey: "faq.q1", aKey: "faq.a1" },
    { qKey: "faq.q2", aKey: "faq.a2" },
    { qKey: "faq.q3", aKey: "faq.a3" },
    { qKey: "faq.q4", aKey: "faq.a4" },
  ];
  
  return (
    <section id="faq" className="py-16 md:py-24 border-t">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <SectionTitle 
          eyebrow={t('faq.eyebrow')} 
          title={t('faq.title')} 
        />
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, i)=> (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{t(item.qKey)}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{t(item.aKey)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

// --- Contact ---
const Contact: React.FC = () => {
  const { t } = useLanguage();
  const {
    formData,
    errors,
    isSubmitting,
    isSubmitted,
    submitError,
    updateField,
    submitForm,
  } = useContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitForm();
  };
  
  return (
    <section id="contact" className="py-16 md:py-24 border-t">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <SectionTitle 
          eyebrow={t('contact.eyebrow')} 
          title={t('contact.title')} 
          subtitle={t('contact.subtitle')} 
        />
        
        <Card className="relative overflow-hidden">
          {/* Success overlay */}
          {isSubmitted && (
            <div className="absolute inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {t('contact.title')} {t('hero.outcomeBasedSows')}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {t('contact.expect1')}
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm">
                  <Mail className="w-4 h-4" />
                  <span>jogule+candes@gmail.com</span>
                </div>
              </div>
            </div>
          )}
          
          <CardContent className="p-6 grid md:grid-cols-2 gap-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Input 
                    placeholder={t('contact.fullName')} 
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className={errors.fullName ? 'border-destructive' : ''}
                    disabled={isSubmitting || isSubmitted}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.fullName}
                    </p>
                  )}
                </div>
                
                <div>
                  <Input 
                    placeholder={t('contact.workEmail')} 
                    type="email"
                    value={formData.workEmail}
                    onChange={(e) => updateField('workEmail', e.target.value)}
                    className={errors.workEmail ? 'border-destructive' : ''}
                    disabled={isSubmitting || isSubmitted}
                  />
                  {errors.workEmail && (
                    <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.workEmail}
                    </p>
                  )}
                </div>
              </div>
              
              <Input 
                placeholder={t('contact.company')} 
                value={formData.company}
                onChange={(e) => updateField('company', e.target.value)}
                disabled={isSubmitting || isSubmitted}
              />
              
              <Input 
                placeholder={t('contact.roleTitle')} 
                value={formData.roleTitle}
                onChange={(e) => updateField('roleTitle', e.target.value)}
                disabled={isSubmitting || isSubmitted}
              />
              
              <div>
                <Textarea 
                  placeholder={t('contact.outcomeQuestion')} 
                  rows={6}
                  value={formData.outcomeQuestion}
                  onChange={(e) => updateField('outcomeQuestion', e.target.value)}
                  className={errors.outcomeQuestion ? 'border-destructive resize-none' : 'resize-none'}
                  disabled={isSubmitting || isSubmitted}
                />
                {errors.outcomeQuestion && (
                  <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.outcomeQuestion}
                  </p>
                )}
              </div>
              
              {/* Submit error */}
              {submitError && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <p className="text-sm text-destructive flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {submitError}
                  </p>
                </div>
              )}
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isSubmitting || isSubmitted}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {t('contact.sendInquiry')}...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    {t('contact.sendInquiry')}
                  </>
                )}
              </Button>
              
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <Mail className="h-3.5 w-3.5"/> hello@candes.dev 
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5"/> +1 (555) 555‑5555
                </span>
              </p>
            </form>
            
            {/* What to expect section */}
            <div className="space-y-4">
              <div className="rounded-xl border p-4">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  {t('contact.whatToExpect')}
                </h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5"/>
                    {t('contact.expect1')}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5"/>
                    {t('contact.expect2')}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5"/>
                    {t('contact.expect3')}
                  </li>
                </ul>
              </div>
              
              <div className="rounded-xl border p-4">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  {t('contact.securityComplianceTitle')}
                </h4>
                <p className="text-sm text-muted-foreground">{t('contact.securityComplianceDesc')}</p>
              </div>
              
              {/* Response time indicator */}
              <div className="rounded-xl bg-primary/5 border border-primary/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <Timer className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-medium text-sm">24-Hour Response Guarantee</h5>
                    <p className="text-xs text-muted-foreground">
                      We&apos;ll reach out within 24 hours to schedule your consultation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

// --- Footer ---
const Footer: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="border-t py-8">
      <div className="mx-auto max-w-6xl px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>{t('footer.copyright').replace('{year}', new Date().getFullYear().toString())}</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-primary">{t('footer.privacy')}</a>
          <a href="#" className="hover:text-primary">{t('footer.terms')}</a>
          <a href="#" className="hover:text-primary">{t('footer.contact')}</a>
        </div>
      </div>
    </footer>
  );
};

export default function CandesLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <TrustBar />
      <Value />
      <How />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
