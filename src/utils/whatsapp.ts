import { z } from 'zod';

export const BUDGET_OPTIONS = [
  { value: 'under_15000', label: 'Under ₹15,000 / person' },
  { value: '15000_30000', label: '₹15,000 – ₹30,000 / person' },
  { value: '30000_50000', label: '₹30,000 – ₹50,000 / person' },
  { value: '50000_plus', label: '₹50,000+ / person (Luxury)' },
  { value: 'undecided', label: 'Flexible / Advise me' },
] as const;

export const REGION_OPTIONS = [
  { value: 'kashmir', label: 'Kashmir Valley (Srinagar, Gulmarg, Pahalgam, Sonamarg)' },
  { value: 'jammu', label: 'Jammu Region (Vaishno Devi, Katra, Patnitop)' },
  { value: 'both', label: 'Both Kashmir Valley & Jammu Region' },
  { value: 'undecided', label: 'Not sure yet — suggest best route' },
] as const;

export const enquirySchema = z
  .object({
    customer_name: z
      .string()
      .trim()
      .min(2, 'Please enter your full name (at least 2 characters).')
      .max(100, 'Name must be under 100 characters.'),
    email: z
      .string()
      .trim()
      .email('Please enter a valid email address.')
      .transform((v) => v.toLowerCase()),
    phone: z
      .string()
      .trim()
      .min(7, 'Please enter a valid mobile / WhatsApp number.')
      .max(20, 'Phone number looks too long.')
      .regex(/^[+\d\s()-]{7,20}$/, 'Use digits, +, spaces, or hyphens only.'),
    travel_start_date: z.string().optional().or(z.literal('')),
    travel_end_date: z.string().optional().or(z.literal('')),
    adults: z.coerce.number().int().min(1, 'At least 1 adult is required.').max(50),
    children: z.coerce.number().int().min(0).max(30),
    budget_range: z.string().default('undecided'),
    preferred_region: z.enum(['kashmir', 'jammu', 'both', 'undecided']).default('kashmir'),
    message: z.string().trim().max(2000, 'Message cannot exceed 2,000 characters.').default(''),
    consent: z.literal(true, {
      errorMap: () => ({ message: 'Please confirm we may contact you regarding this enquiry.' }),
    }),
  })
  .superRefine((data, ctx) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    if (data.travel_start_date && data.travel_start_date < todayStr) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['travel_start_date'],
        message: 'Travel start date cannot be in the past.',
      });
    }
    if (
      data.travel_start_date &&
      data.travel_end_date &&
      data.travel_end_date < data.travel_start_date
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['travel_end_date'],
        message: 'Return date must be on or after the start date.',
      });
    }
  });

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export interface CustomPackageSummary {
  routeString: string;
  totalDays: number;
  totalNights: number;
  stayTierLabel: string;
  vehicleLabel: string;
  estimatedPerAdultINR: string;
}

export interface WhatsAppEnquiryPayload {
  packageTitle?: string;
  customPlan?: CustomPackageSummary;
  values: Pick<
    EnquiryFormValues,
    | 'customer_name'
    | 'phone'
    | 'email'
    | 'travel_start_date'
    | 'travel_end_date'
    | 'adults'
    | 'children'
    | 'budget_range'
    | 'preferred_region'
    | 'message'
  >;
}

export function formatEnquiryWhatsAppMessage({
  packageTitle,
  customPlan,
  values,
}: WhatsAppEnquiryPayload): string {
  const header = customPlan
    ? '*New Custom Package Request — Jammu Hills Tour and Travel*'
    : packageTitle
      ? '*New Package Quote Request — Jammu Hills Tour and Travel*'
      : '*New Trip Enquiry — Jammu Hills Tour and Travel*';

  const lines: string[] = [header, ''];

  if (customPlan) {
    lines.push('*Custom Package Plan:*');
    lines.push(`• Route: ${customPlan.routeString}`);
    lines.push(`• Duration: ${customPlan.totalDays} Days / ${customPlan.totalNights} Nights`);
    lines.push(`• Stay Tier: ${customPlan.stayTierLabel}`);
    lines.push(`• Transport: ${customPlan.vehicleLabel}`);
    lines.push(`• Indicative Estimate: ${customPlan.estimatedPerAdultINR} / adult`);
    lines.push('');
  } else if (packageTitle) {
    lines.push(`*Selected Package:* ${packageTitle}`);
    lines.push('');
  }

  const dateText = values.travel_start_date
    ? values.travel_end_date
      ? `${values.travel_start_date} to ${values.travel_end_date}`
      : `From ${values.travel_start_date}`
    : 'Flexible';

  const guestText =
    values.children > 0
      ? `${values.adults} Adult(s), ${values.children} Child(ren)`
      : `${values.adults} Adult(s)`;

  const regionLabel =
    REGION_OPTIONS.find((r) => r.value === values.preferred_region)?.label ??
    values.preferred_region;
  const budgetLabel =
    BUDGET_OPTIONS.find((b) => b.value === values.budget_range)?.label ?? values.budget_range;

  lines.push('*Traveller Details:*');
  lines.push(`• Name: ${values.customer_name.trim()}`);
  lines.push(`• Phone: ${values.phone.trim()}`);
  lines.push(`• Email: ${values.email.trim().toLowerCase()}`);
  lines.push(`• Dates: ${dateText}`);
  lines.push(`• Guests: ${guestText}`);
  if (!packageTitle) {
    lines.push(`• Region: ${regionLabel}`);
  }
  lines.push(`• Budget: ${budgetLabel}`);

  const cleanNotes = values.message.trim();
  if (cleanNotes) {
    lines.push(`• Notes: ${cleanNotes}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppEnquiryUrl(
  whatsappNumber: string,
  payload: WhatsAppEnquiryPayload
): string {
  const digitsOnly = whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(
    formatEnquiryWhatsAppMessage(payload)
  )}`;
}
