import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

// Le site déployé peut recevoir une valeur incorrecte dans
// NEXT_PUBLIC_SUPABASE_ANON_KEY (par ex. la référence du projet).
// Ne jamais utiliser un identifiant de projet comme clé API.
// Cette clé publishable est publique et peut être incluse côté navigateur.
// Les clés secrètes/service_role ne doivent jamais être exposées ici.
const publicProjectKey = "sb_publishable_eRD4M5l-YqpcCeQ0O3g5vQ_kBOtRkUJ";
const configuredPublicKeys = [
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
];
const validPublicKey = configuredPublicKeys.find(
  key => typeof key === "string" &&
    (key.startsWith("sb_publishable_") ||
      /^eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(key))
);
const supabasePublicKey = validPublicKey || publicProjectKey;

export const supabase = createClient(supabaseUrl, supabasePublicKey);
