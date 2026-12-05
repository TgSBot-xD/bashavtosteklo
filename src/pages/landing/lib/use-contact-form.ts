import emailjs from '@emailjs/browser';
import * as Sentry from '@sentry/nextjs';
import { useMetrica } from 'next-yandex-metrica';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import type { ContactFormData } from 'pages/landing/models/types';

export type SubmitStatus = 'idle' | 'success' | 'error';

interface UseContactFormOptions {
  defaultService: string;
}

export function useContactForm({ defaultService }: UseContactFormOptions) {
  const { reachGoal } = useMetrica();
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    if (data.website !== '') {
      setSubmitStatus('success');
      form.reset();
      return;
    }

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
        },
      );

      setSubmitStatus('success');
      reachGoal('form_submit_success', { service: data.service });
      form.reset();
    } catch (error) {
      setSubmitStatus('error');
      reachGoal('form_submit_error');
      Sentry.captureException(error, {
        tags: { component: 'ContactForm', action: 'emailSubmit' },
        extra: { service: data.service },
      });
    } finally {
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
