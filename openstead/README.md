# Connect Server-rendered applications to Openstead Studio

Copy the **Project URL** and **publishable or anon key** from Studio’s Connect dialog. Use the project gateway URL, with no `/rest/v1` suffix. Keep service-role keys out of browser, mobile, and agent configurations.

Local preview gateway URLs only work on the Studio host. Use a host-side client during local development and a reachable HTTPS project URL for remote devices or deployed apps. Local browser apps may use loopback development origins.

Install `@supabase/supabase-js` and `@supabase/ssr`. Keep the project’s authentication cookies distinct from the Studio dashboard session.

```js
import { createServerClient } from '@supabase/ssr'

const client = createServerClient(projectUrl, publishableKey, {
  cookies: { getAll: () => requestCookies.getAll(), setAll: writeResponseCookies },
})
```

Use the framework's request and response cookie APIs. Verify the project user's claims on the server and apply database RLS policies.

Replace `example` in sample queries with a table your project exposes and permits through RLS.
