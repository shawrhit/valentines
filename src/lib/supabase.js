import { createClient } from '@supabase/supabase-js';

// Public (publishable) key for the wish jar's `wishes` table.
// Columns: id uuid primary key, text text, created_at timestamp.
const supabaseUrl = 'https://btaybuyzqtgbqvkwluwy.supabase.co';
const supabaseAnonKey = 'sb_publishable_syqfVzHNqwiQbGzmmFTf7w_aIKTN0lI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
