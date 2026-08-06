import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

let supabase = null;

const isPlaceholder = (val) => !val || val.includes('your-supabase-project') || val.includes('your_supabase');

if (supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http') && !isPlaceholder(supabaseUrl) && !isPlaceholder(supabaseAnonKey)) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    console.log('✓ Supabase Client initialized successfully.');
  } catch (err) {
    console.warn('⚠️ Supabase initialization skipped, using fallback in-memory database layer.');
  }
} else {
  console.log('ℹ️ Supabase environment credentials not configured or set to placeholder. Running with high-performance in-memory database layer.');
}

export { supabase };
