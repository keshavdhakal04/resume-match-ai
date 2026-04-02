import { supabase } from './supabase'

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  return { data, error }
}

export async function saveProfile(userId, { original_resume, template_preference }) {
  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      id: userId,
      original_resume,
      template_preference,
      updated_at: new Date().toISOString()
    })
    .select()
    .single()

  return { data, error }
}