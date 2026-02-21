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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/foxsys1/Portofolio)

### Manual Deployment Steps

1. **Create a Vercel account** at [vercel.com](https://vercel.com) if you don't have one.

2. **Install the Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

3. **Deploy via CLI**:
   ```bash
   vercel
   ```
   Follow the prompts — Vercel will auto-detect this as a Next.js project.

4. **Deploy via Vercel Dashboard**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository (`foxsys1/Portofolio`)
   - Vercel auto-detects the Next.js framework. The following settings are pre-configured in `vercel.json` but can be confirmed in the dashboard:
     | Setting | Value |
     |---|---|
     | **Framework Preset** | Next.js |
     | **Build Command** | `npm run build` |
     | **Install Command** | `npm install` |
     | **Output Directory** | `.next` |
   - Click **Deploy**.

5. **Environment Variables**: If your project uses any environment variables (e.g., API keys), add them under **Project Settings → Environment Variables** in the Vercel dashboard before deploying.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
