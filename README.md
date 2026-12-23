# CYTO-VISION review site

    npm install
    npm run dev     # design preview (sending needs the API, see below)
    npm run build

## Deploy on Vercel
1. Push this folder to GitHub and import it in Vercel (preset: Vite).
2. In the Vercel project, add an Upstash Redis database from Storage / Marketplace and connect it.
3. Check the environment variables KV_REST_API_URL and KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / _TOKEN) exist, then redeploy.
4. Send a test review and look for the list `cv:reviews` in the Upstash data browser.

To test sending locally, use `vercel dev`.
Spam protection is only a hidden honeypot field; there is no rate limit.
