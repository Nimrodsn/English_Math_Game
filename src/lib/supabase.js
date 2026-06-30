import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
)

export function getDeviceId() {
  let id = localStorage.getItem('heroquest-device-id')
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem('heroquest-device-id', id)
  }
  return id
}
