import { createClient } from '@supabase/supabase-js'

// REPLACE THE TEXT inside the quotes with your actual keys from Supabase Website
const supabaseUrl = 'https://vnsnktivnnhnivggxmap.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZuc25rdGl2bm5obml2Z2d4bWFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1MTQ2NTEsImV4cCI6MjA4NjA5MDY1MX0.bojQyxT9GEo8ZkNQKm1cV2KgN8VEeOCyUuhMv4gd-mk'

export const supabase = createClient(supabaseUrl, supabaseKey)