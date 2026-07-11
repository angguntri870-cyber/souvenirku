import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL || import.meta.env.PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co';
const supabaseAnonKey = process.env.PUBLIC_SUPABASE_ANON_KEY || import.meta.env.PUBLIC_SUPABASE_ANON_KEY || 'dummy';

if (supabaseUrl === 'https://dummy.supabase.co') {
  console.warn('[supabase] WARNING: PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY are missing!');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
