import type { BusinessHour, BusinessSettings, Service } from './types';

// Demo mode content (no Supabase project connected): the same starter data the
// Profit Studio guide's setup SQL inserts. Nothing here is ever saved.
export const DEMO_SERVICES: Service[] = [
  { id: 'demo-1', name: 'Signature Facial', description: 'Treat your skin with our signature deep cleansing and hydration facial.', duration_minutes: 60, price: 85, is_active: true },
  { id: 'demo-2', name: 'Full Makeup Session', description: 'Professional makeup application for any special occasion or event.', duration_minutes: 45, price: 65, is_active: true },
  { id: 'demo-3', name: 'Brow Shaping & Tint', description: 'Precise brow shaping combined with a custom tint for a polished look.', duration_minutes: 30, price: 40, is_active: true },
  { id: 'demo-4', name: 'Lash Lift & Tint', description: 'Lift and darken your natural lashes for a beautiful, effortless look.', duration_minutes: 60, price: 75, is_active: true },
  { id: 'demo-5', name: 'Bridal Consultation', description: 'A specialized consultation to plan your perfect bridal beauty look.', duration_minutes: 45, price: 50, is_active: true },
].sort((a, b) => a.price - b.price);

const day = (weekday: number, open: boolean, start = '09:00:00', end = '18:00:00'): BusinessHour => ({ id: `demo-h${weekday}`, weekday, is_open: open, start_time: start, end_time: end });

export const DEMO_HOURS: BusinessHour[] = [
  day(0, false), day(1, true), day(2, true), day(3, true), day(4, true), day(5, true, '09:00:00', '19:00:00'), day(6, true, '10:00:00', '16:00:00'),
];

export const DEMO_SETTINGS: BusinessSettings = {
  id: 'demo-settings',
  business_name: 'Lumina Beauty Studio',
  business_email: 'hello@luminabeauty.com',
  business_phone: '+1 555 123 4567',
  business_address: '123 Elegance St, Beverly Hills, CA',
  slot_interval_minutes: 30,
  booking_notice_hours: 2,
  time_zone: 'America/Los_Angeles',
};
