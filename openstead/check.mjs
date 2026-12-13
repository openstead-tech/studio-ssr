import { createServerClient } from '@supabase/ssr'

const { OPENSTEAD_URL, OPENSTEAD_PUBLISHABLE_KEY, OPENSTEAD_CHECK_TABLE } = process.env
if (!OPENSTEAD_URL || !OPENSTEAD_PUBLISHABLE_KEY || !OPENSTEAD_CHECK_TABLE) {
  throw Error('Set the project URL, publishable key and a readable table name')
}
const cookies = new Map()
const project = createServerClient(OPENSTEAD_URL, OPENSTEAD_PUBLISHABLE_KEY, {
  cookies: {
    getAll: () => [...cookies.values()],
    setAll: (updates) => { for (const cookie of updates) cookies.set(cookie.name, cookie) },
  },
})
const { data: { session }, error: authError } = await project.auth.getSession()
if (authError || session) throw Error('Unexpected session in a fresh SSR request')
const { error } = await project.from(OPENSTEAD_CHECK_TABLE).select('*', { head: true }).limit(1)
if (error) throw Error('Openstead SSR Data API check failed: ' + error.code)
console.log('Openstead Data API and fresh SSR cookie session passed')
