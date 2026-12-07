import emailjs from '@emailjs/browser';
import * as Sentry from '@sentry/nextjs';
import { useMetrica } from 'next-yandex-metrica';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import type { ContactFormData } from 'pages/landing/models/types';

export type SubmitStatus = 'idle' | 'success' | 'error';

interface UseContactFormOptions {
  defaultService: string;
}

export function useContactForm({ defaultService }: UseContactFormOptions) {
  const { reachGoal } = useMetrica();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitting = useRef(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const form = useForm<ContactFormData>({
    defaultValues: {
      name: '',
      phone: '',
      service: defaultService,
      comment: '',
      website: '',
    },
  });
  const onSubmit = async (data: ContactFormData) => {
    if (submitting.current) return;

    if (data.website !== '') {
      setSubmitStatus('success');
      form.reset();
      return;
    }

    submitting.current = true;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const cleanPhone = data.phone.replace(/\D/g, '');
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS configuration is incomplete');
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: data.name.trim(),
          phone: `+7 ${data.phone}`,
          phone_raw: `+7${cleanPhone}`,
          service: data.service,
          comment: data.comment?.trim() || 'Не указан',
        },
        {
          publicKey,
          blockHeadless: true,
          limitRate: { id: 'contact-form', throttle: 30_000 },
        },
      );

      setSubmitStatus('success');
      reachGoal('form_submit_success', { service: data.service });
      form.reset();
    } catch {
      setSubmitStatus('error');
      reachGoal('form_submit_error');
      // Do not forward provider responses, form values or customer details to monitoring.
      Sentry.captureMessage('Contact form submission failed', {
        level: 'warning',
        tags: { component: 'ContactForm', action: 'emailSubmit' },
      });
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  return {
    form,
    isSubmitting,
    submitStatus,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
