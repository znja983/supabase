// src/supabase.js 
import { createClient } from '@supabase/supabase-js'; 
const supabaseUrl = 'https://sdmgqjbfmrahtxnccaem.supabase.co'; 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkbWdxamJmbXJhaHR4bmNjYWVtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjcwNDk5NiwiZXhwIjoyMDc4MjgwOTk2fQ._Ij-K2mHFHsraWqjh_blUVXxvMy0TELLSSirSAab58U'; 
export const supabase = createClient(supabaseUrl, supabaseKey);