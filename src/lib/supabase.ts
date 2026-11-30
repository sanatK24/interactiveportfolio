// Supabase client intentionally removed.
// This file no longer depends on '@supabase/supabase-js'.
// The project now uses `src/lib/backend.ts` as the application-facing backend stub.

export const supabase = null as any;

export function createClient() {
  throw new Error('Supabase client removed. Use src/lib/backend.ts to wire a new backend.');
}
