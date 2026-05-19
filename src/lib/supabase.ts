import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export type Lead = {
  id?: number;
  full_name: string;
  phone: string;
  facility: 'gym' | 'aqua' | 'salon' | 'general';
  membership_type?: string;
  service?: string;
  message?: string;
  created_at?: string;
  status?: 'new' | 'contacted' | 'converted' | 'archived';
};

export async function submitLead(lead: Omit<Lead, 'id' | 'created_at' | 'status'>) {
  const { data, error } = await supabase
    .from('leads')
    .insert([
      {
        ...lead,
        status: 'new',
      },
    ])
    .select()
    .single();

  if (error) {
    console.error('Supabase error:', error);
    throw new Error(error.message);
  }

  return data;
}

export async function getLeads() {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Supabase error:', error);
    throw new Error(error.message);
  }

  return data;
}
