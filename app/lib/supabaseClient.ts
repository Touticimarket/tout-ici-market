import {createClient} from "@supabase/supabase-js";
import {supabaseUrl,supabasePublicKey} from "./supabasePublicConfig";
export const supabase=createClient(supabaseUrl,supabasePublicKey);
