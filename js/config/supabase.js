const SUPABASE_URL =
    "https://hhsyecxmoezghebubgjq.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_sr0BFRBTo_ReZ6hjPCmY3g_YuajUoF6";

export const supabaseClient =
    supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );