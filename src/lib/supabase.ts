import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * True when real Supabase settings are present. Without them the site runs in
 * demo mode: sample services and hours, simulated bookings, nothing is saved.
 */
export const isSupabaseConfigured =
  !!supabaseUrl &&
  !!supabaseAnonKey &&
  /^https:\/\/.+\.supabase\.co\/?$/.test(supabaseUrl) &&
  !supabaseUrl.includes('your-project-ref') &&
  !supabaseAnonKey.includes('your-supabase');

if (!isSupabaseConfigured && import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.warn(
    '[Supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set: running in demo mode. ' +
      'Add them to .env.local to connect your own Supabase project.',
  );
}

export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl! : 'https://demo-mode.invalid',
  isSupabaseConfigured ? supabaseAnonKey! : 'demo-mode',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);
