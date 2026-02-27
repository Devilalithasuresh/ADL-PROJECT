import {createClient} from '@supabase/supabase-js';

const supabaseUrl='https://apuwkqkwfzqysklnqpca.supabase.co';
const supabaseKey='sb_publishable_wLAvjNk2bRLrmDVXJqyFpQ_etuJz_3A';

export const supabase=createClient(supabaseUrl, supabaseKey);