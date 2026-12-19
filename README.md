This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Profiles and where progress is saved

On first visit the app asks you to create a profile (a name and a passcode of 4+ characters),
or to pick an existing one. Each profile's progress is stored on the server, so it survives
redeploys and follows you across devices. Progress already saved in a browser from before
profiles existed can be brought into the first profile you create there.

Storage is picked from environment variables:

| Host | Set | Data lives in |
| --- | --- | --- |
| Vercel / Netlify / any serverless host | `KV_REST_API_URL` + `KV_REST_API_TOKEN` (Vercel KV / Upstash integration) or `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` | Redis |
| VPS, Docker, Render/Railway with a disk | `DATA_DIR` (optional, default `./.data`) | JSON files; put `DATA_DIR` on a persistent volume |

Serverless hosts wipe their file system on every deploy, so they **need** the Redis variables.
Optional: `SESSION_SECRET` signs the login cookie (one is generated and stored if unset),
`STORAGE_PREFIX` namespaces the Redis keys (default `study-tracker:`).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
