import { createClient } from "@supabase/supabase-js";
const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://lwllokrgunpihqbihyti.supabase.co";
const publicKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_02LmnUDBS5ZJ-8gC1eJ7Fg_BudHYKfP";
export const supabase = createClient(url, publicKey);
