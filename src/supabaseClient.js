import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gmmvtjcfmoioqrmyhjvw.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdtbXZ0amNmbW9pb3FybXloanZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk1OTU4MTEsImV4cCI6MjA3NTE3MTgxMX0.LWo3YnZ0IOOcK9t7G48tZO0Dbk25J9tzVA3AmnSZC30'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)