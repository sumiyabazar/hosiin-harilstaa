import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://xoqawpnlqpngfrdukdbg.supabase.co';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_KEY || 'sb_publishable_Dhg9B1R6FpQtgqfcYUynMw_GC8UuT5f';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Хосын захиалга үүсгэх
export const createCoupleOrder = async (orderData) => {
  const { data, error } = await supabase
    .from('couple_orders')
    .insert([{
      code: orderData.code,
      name: orderData.name,
      partner_name: orderData.partnerName,
      phone: orderData.phone,
      email: orderData.email || null,
      relationship_type: orderData.relationshipType,
      scores: orderData.scores,
      status: 'pending'
    }])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const checkCoupleOrderStatus = async (code) => {
  const { data, error } = await supabase
    .from('couple_orders')
    .select('status')
    .eq('code', code)
    .single();
  if (error) return null;
  return data?.status;
};

export const getAllCoupleOrders = async () => {
  const { data, error } = await supabase
    .from('couple_orders')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
};

export const approveCoupleOrder = async (code) => {
  const { data, error } = await supabase
    .from('couple_orders')
    .update({ status: 'approved', approved_at: new Date().toISOString() })
    .eq('code', code)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteCoupleOrder = async (code) => {
  const { error } = await supabase
    .from('couple_orders')
    .delete()
    .eq('code', code);
  if (error) throw error;
  return true;
};
