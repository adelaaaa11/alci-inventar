import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://fbqamxaaaectksltttyf.supabase.co";

const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZicWFteGFhYWVjdGtzbHR0dHlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyMDM4MTksImV4cCI6MjA5Nzc3OTgxOX0.Uf7QDRy_j4fLAuRfrCo1fq7G1LattDcEX06qP4npAcQ";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);