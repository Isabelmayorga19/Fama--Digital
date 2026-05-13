import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://shrhrdsgnkzycrkykcxe.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNocmhyZHNnbmt6eWNya3lrY3hlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE1MDcyNTEsImV4cCI6MjA3NzA4MzI1MX0.3ZAmKYNalfvs2xwDG4D_tLxjm582z2TqD4-db4PeniY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
