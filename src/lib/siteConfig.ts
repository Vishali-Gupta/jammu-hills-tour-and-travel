export const siteConfig = {
  brandName: 'Jammu Hills Tour and Travel',
  shortTagline: 'Jammu & Kashmir',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://jammuhillstour.in').replace(/\/$/, ''),
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917006090130',
  phoneDisplay: '+91 70060 90130',
  phones: [
    { display: '+91 70060 90130', href: 'tel:+917006090130', label: 'WhatsApp & Enquiries' },
    { display: '+91 95967 87130', href: 'tel:+919596787130', label: 'Booking & Support' },
  ],
  email: 'Jammuhillstour@gmail.com',
  offices:
    'Boulevard Road, Srinagar · Railway Road, Chowk, near Jij, Katra, Jammu and Kashmir 182301',
  desks: [
    'Boulevard Road, Srinagar, Jammu and Kashmir',
    'Railway Road, Chowk, near Jij, Katra, Jammu and Kashmir 182301',
  ],
};
