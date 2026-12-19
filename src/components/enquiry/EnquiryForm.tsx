'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { siteConfig } from '../../lib/siteConfig';
import {
  BUDGET_OPTIONS,
  REGION_OPTIONS,
  buildWhatsAppEnquiryUrl,
  enquirySchema,
  formatEnquiryWhatsAppMessage,
  type CustomPackageSummary,
  type EnquiryFormValues,
} from '../../utils/whatsapp';

export interface EnquiryFormProps {
  packageTitle?: string;
  customPlan?: CustomPackageSummary;
  defaultRegion?: EnquiryFormValues['preferred_region'];
  defaultMessage?: string;
  compact?: boolean;
}

export function EnquiryForm({
  packageTitle,
  customPlan,
  defaultRegion = 'kashmir',
  defaultMessage = '',
  compact = false,
}: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState<{
    name: string;
    whatsappUrl: string;
    formattedMessage: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      customer_name: '',
      email: '',
      phone: '',
      travel_start_date: '',
      travel_end_date: '',
      adults: 2,
      children: 0,
      budget_range: '15000_30000',
      preferred_region: defaultRegion,
      message: defaultMessage,
      consent: true,
    },
  });

  const onSubmit = (values: EnquiryFormValues) => {
    const waPayload = { packageTitle, customPlan, values };
    const formattedMessage = formatEnquiryWhatsAppMessage(waPayload);
    const whatsappUrl = buildWhatsAppEnquiryUrl(siteConfig.whatsappNumber, waPayload);

    try {
      if (typeof window !== 'undefined' && typeof window.open === 'function') {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      // Popup blocked; user can click the button below
    }

    setSubmitted({
      name: values.customer_name,
      whatsappUrl,
      formattedMessage,
    });
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
        <h3 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
          Enquiry Ready to Send
        </h3>
        <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
          Thank you, <strong>{submitted.name}</strong>. Your request has been formatted for WhatsApp. Tap below if WhatsApp didn&apos;t open automatically.
        </p>

        <div className="pt-1 flex flex-wrap justify-center gap-2.5">
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--color-whatsapp)] text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:brightness-95 transition"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Send Formatted Request on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              reset();
            }}
            className="px-4 py-2.5 rounded-full border border-emerald-300 text-xs font-semibold text-emerald-900 hover:bg-white transition cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>

        <details className="text-left pt-2">
          <summary className="text-[11px] font-semibold text-emerald-900 cursor-pointer text-center">
            Preview formatted WhatsApp message
          </summary>
          <pre className="mt-2 bg-white border border-emerald-200 rounded-xl p-3 text-[11px] text-[var(--color-charcoal)] whitespace-pre-wrap font-sans leading-relaxed">
            {submitted.formattedMessage}
          </pre>
        </details>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
      {packageTitle && (
        <div className="bg-[var(--color-ivory)] border border-[var(--color-border)] rounded-xl px-3.5 py-2.5 text-xs">
          <span className="text-[var(--color-muted)]">Selected package:</span>{' '}
          <strong className="text-[var(--color-forest)]">{packageTitle}</strong>
        </div>
      )}

      <div className={compact ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'}>
        <div>
          <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="Your full name"
            {...register('customer_name')}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[var(--color-forest)] bg-white"
          />
          {errors.customer_name && (
            <p className="text-[11px] text-rose-700 mt-1">{errors.customer_name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
            Mobile / WhatsApp *
          </label>
          <input
            type="tel"
            placeholder="+91 98..."
            {...register('phone')}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[var(--color-forest)] bg-white"
          />
          {errors.phone && (
            <p className="text-[11px] text-rose-700 mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
          Email Address *
        </label>
        <input
          type="email"
          placeholder="you@example.com"
          {...register('email')}
          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-[var(--color-forest)] bg-white"
        />
        {errors.email && (
          <p className="text-[11px] text-rose-700 mt-1">{errors.email.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
            Start Date
          </label>
          <input
            type="date"
            {...register('travel_start_date')}
            className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-[var(--color-forest)] bg-white"
          />
          {errors.travel_start_date && (
            <p className="text-[11px] text-rose-700 mt-1">{errors.travel_start_date.message}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
            End Date
          </label>
          <input
            type="date"
            {...register('travel_end_date')}
            className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-[var(--color-forest)] bg-white"
          />
          {errors.travel_end_date && (
            <p className="text-[11px] text-rose-700 mt-1">{errors.travel_end_date.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
            Adults *
          </label>
          <input
            type="number"
            min={1}
            max={50}
            {...register('adults')}
            className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white"
          />
          {errors.adults && (
            <p className="text-[11px] text-rose-700 mt-1">{errors.adults.message}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
            Children
          </label>
          <input
            type="number"
            min={0}
            max={30}
            {...register('children')}
            className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white"
          />
          {errors.children && (
            <p className="text-[11px] text-rose-700 mt-1">{errors.children.message}</p>
          )}
        </div>
      </div>

      {!packageTitle && (
        <div>
          <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
            Preferred Region
          </label>
          <select
            {...register('preferred_region')}
            className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs bg-white"
          >
            {REGION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
          Indicative Budget
        </label>
        <select
          {...register('budget_range')}
          className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs bg-white"
        >
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-[var(--color-charcoal)] mb-1">
          Trip Preferences / Notes
        </label>
        <textarea
          rows={compact ? 2 : 3}
          placeholder="Hotel category, houseboat night, helicopter option, senior citizens, or special requests..."
          {...register('message')}
          className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-[var(--color-forest)] bg-white"
        />
        {errors.message && (
          <p className="text-[11px] text-rose-700 mt-1">{errors.message.message}</p>
        )}
      </div>

      <label className="flex items-start gap-2 text-[11px] text-[var(--color-muted)] cursor-pointer">
        <input
          type="checkbox"
          {...register('consent')}
          className="mt-0.5 accent-[var(--color-forest)]"
        />
        <span>
          I agree to be contacted by {siteConfig.brandName} via WhatsApp, phone, or email regarding this travel enquiry.
        </span>
      </label>
      {errors.consent && <p className="text-[11px] text-rose-700">{errors.consent.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full font-medium transition cursor-pointer bg-[var(--color-forest)] text-white hover:bg-[var(--color-forest-dark)] px-5 py-3 text-sm disabled:opacity-50"
      >
        <WhatsAppIcon className="w-5 h-5" />
        Send Enquiry on WhatsApp →
      </button>
      <p className="text-[11px] text-center text-[var(--color-muted)]">
        Free quotation · Opens formatted request directly on WhatsApp
      </p>
    </form>
  );
}
