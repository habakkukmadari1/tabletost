import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://irgfozgrjmglrugtzweu.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyZ2Zvemdyam1nbHJ1Z3R6d2V1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MDM2NzksImV4cCI6MjA3OTI3OTY3OX0.RW7Rn07VjAEm-WJi4lU6cRK4WDpw8hJTkQj1uKO6xt0";

export const supabase = createClient(supabaseUrl, supabaseKey);
