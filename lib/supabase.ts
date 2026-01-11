import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'

const supabaseUrl = 'https://yczxovntwvwbjkxohvuz.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inljenhvdm50d3Z3YmpreG9odnV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2NTE5OTgsImV4cCI6MjA4MDIyNzk5OH0.fNrQvgsbP9eXTe7y9bJrVg5N4gkhtfdPJBolxLP1UKU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})