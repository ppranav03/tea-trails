import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://dkrqdfobcbrkqcfzuedx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRrcnFkZm9iY2Jya3FjZnp1ZWR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMzk2NjcsImV4cCI6MjA3MTgxNTY2N30.6ZdmIVvUhn9qCuS4gN2VOJBOKV5urfEmDdwNLKvAnB0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
