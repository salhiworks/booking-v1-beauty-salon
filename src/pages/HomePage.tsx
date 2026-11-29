import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from '../components/public/Navbar';
import Hero from '../components/public/Hero';
import Services from '../components/public/Services';
import About from '../components/public/About';
import Booking from '../components/public/Booking';
import Footer from '../components/public/Footer';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { DEMO_HOURS, DEMO_SERVICES, DEMO_SETTINGS } from '../lib/demoData';
import type {
  BlockedDate,
  BusinessHour,
  BusinessSettings,
  Service,
} from '../lib/types';

export default function HomePage() {
  const [services, setServices] = useState<Service[]>([]);
  const [businessHours, setBusinessHours] = useState<BusinessHour[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [loadingServices, setLoadingServices] = useState(true);
  const [loadError, setLoadError] = useState<false | 'missing' | 'error'>(false);
  const [reload, setReload] = useState(0);

  const [initialService, setInitialService] = useState<Service | null>(null);
  const bookingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!isSupabaseConfigured) {
        // Demo mode: sample content, no database.
        setServices(DEMO_SERVICES);
        setBusinessHours(DEMO_HOURS);
        setBlockedDates([]);
        setSettings(DEMO_SETTINGS);
        setLoadingServices(false);
        return;
      }
      setLoadError(false);
      setLoadingServices(true);
      const [svcRes, hoursRes, blockedRes, settingsRes] = await Promise.all([
        supabase
          .from('services')
          .select('*')
          .eq('is_active', true)
          .order('price', { ascending: true }),
        supabase.from('business_hours').select('*').order('weekday'),
        supabase.from('blocked_dates').select('*'),
        supabase.from('business_settings').select('*').limit(1).maybeSingle(),
      ]);

      if (cancelled) return;

      if (svcRes.error || hoursRes.error || blockedRes.error || settingsRes.error) {
        // Never fall back to demo data on a live site. A missing table = a fresh, unset-up database.
        const missingTable = [svcRes, hoursRes, blockedRes, settingsRes].some(
          (r) => r.error?.code === 'PGRST205' || r.error?.code === '42P01',
        );
        setLoadError(missingTable ? 'missing' : 'error');
        setLoadingServices(false);
        return;
      }

      setServices((svcRes.data as Service[]) ?? []);
      setBusinessHours((hoursRes.data as BusinessHour[]) ?? []);
      setBlockedDates((blockedRes.data as BlockedDate[]) ?? []);
      setSettings((settingsRes.data as BusinessSettings | null) ?? null);
      setLoadingServices(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [reload]);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectService = useCallback(
    (svc: Service) => {
      setInitialService(svc);
      // Force re-init on subsequent selections by clearing then setting.
      setTimeout(() => scrollToBooking(), 50);
    },
    [scrollToBooking],
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ivory">
      <Navbar settings={settings} onBook={scrollToBooking} />
      <main>
        <Hero settings={settings} onBook={scrollToBooking} />
        <Services
          services={services}
          loading={loadingServices}
          onSelect={handleSelectService}
        />
        <About />
        <div ref={bookingRef}>
          <Booking
            services={services}
            businessHours={businessHours}
            blockedDates={blockedDates}
            settings={settings}
            initialService={initialService}
            onReset={() => setInitialService(null)}
            loadError={loadError}
            onRetryLoad={() => setReload((n) => n + 1)}
          />
        </div>
      </main>
      <Footer settings={settings} />
    </div>
  );
}
