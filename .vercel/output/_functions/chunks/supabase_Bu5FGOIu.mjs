import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL || "https://whuetodmnsysyyvrbtjo.supabase.co";
const supabaseAnonKey = process.env.PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_itSkm0M6UCgcptZ0l0rA4Q_mc8j8uyU";
if (supabaseUrl === "https://dummy.supabase.co") {
  console.warn("[supabase] WARNING: PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY are missing!");
}
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export { supabase as s };
