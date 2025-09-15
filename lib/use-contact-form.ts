import { useState } from 'react';
import { useLanguage } from './language-context';

interface FormData {
  fullName: string;
  workEmail: string;
  company: string;
  roleTitle: string;
  outcomeQuestion: string;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  outcomeQuestion?: string;
}

interface UseContactFormReturn {
  formData: FormData;
  errors: FormErrors;
  isSubmitting: boolean;
  isSubmitted: boolean;
  submitError: string | null;
  updateField: (field: keyof FormData, value: string) => void;
  submitForm: () => Promise<void>;
  resetForm: () => void;
}

export function useContactForm(): UseContactFormReturn {
  const { language } = useLanguage();
  
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    workEmail: '',
    company: '',
    roleTitle: '',
    outcomeQuestion: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Full name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = language === 'es' 
        ? 'El nombre completo es requerido' 
        : 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = language === 'es'
        ? 'El nombre debe tener al menos 2 caracteres'
        : 'Name must be at least 2 characters long';
    }

    // Email validation
    if (!formData.workEmail.trim()) {
      newErrors.workEmail = language === 'es'
        ? 'El email de trabajo es requerido'
        : 'Work email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.workEmail)) {
        newErrors.workEmail = language === 'es'
          ? 'Por favor ingresa un email válido'
          : 'Please enter a valid email address';
      }
    }

    // Outcome question validation
    if (!formData.outcomeQuestion.trim()) {
      newErrors.outcomeQuestion = language === 'es'
        ? 'Por favor describe el resultado que buscas lograr'
        : 'Please describe the outcome you\'re aiming to achieve';
    } else if (formData.outcomeQuestion.trim().length < 20) {
      newErrors.outcomeQuestion = language === 'es'
        ? 'Por favor proporciona más detalles (mínimo 20 caracteres)'
        : 'Please provide more details (minimum 20 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear specific field error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
    
    // Clear submit error when user makes changes
    if (submitError) {
      setSubmitError(null);
    }
  };

  const submitForm = async (): Promise<void> => {
    setSubmitError(null);
    
    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send inquiry');
      }

      setIsSubmitted(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        resetForm();
      }, 5000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(
        error instanceof Error 
          ? error.message 
          : (language === 'es' 
            ? 'Error al enviar la consulta. Por favor intenta de nuevo.'
            : 'Failed to send inquiry. Please try again.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      workEmail: '',
      company: '',
      roleTitle: '',
      outcomeQuestion: '',
    });
    setErrors({});
    setIsSubmitting(false);
    setIsSubmitted(false);
    setSubmitError(null);
  };

  return {
    formData,
    errors,
    isSubmitting,
    isSubmitted,
    submitError,
    updateField,
    submitForm,
    resetForm,
  };
}
