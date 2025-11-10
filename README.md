# Next Spotify Auth Starter

This project bootstraps a Next.js 15 application with TypeScript, Tailwind CSS, and NextAuth.js configured for Spotify authentication. It also includes helpers for working with the Spotify Web API.

## Getting Started

1. Create a `.env.local` file in the project root with the following values:
   ```ini
   SPOTIFY_CLIENT_ID=your_spotify_client_id
   SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
   NEXTAUTH_SECRET=development_secret
   NEXTAUTH_URL=http://localhost:3000
   ```
   Replace the placeholder values and generate a strong `NEXTAUTH_SECRET` with `openssl rand -base64 32`.

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the dev server:
   ```bash
   npm run dev
   ```

4. Visit [http://localhost:3000](http://localhost:3000) and use the **Continue with Spotify** button. After authorizing, the homepage displays basic session information plus the current access token.

## Commands

- `npm run dev` — start the Next.js development server.
- `npm run build` — create a production build.
- `npm run start` — serve the production build.
- `npm run lint` — run ESLint using the Next.js Core Web Vitals rules.

## Notes

- The project uses JWT sessions and includes automatic Spotify access token refresh logic in `src/lib/auth-options.ts`.
- The helper in `src/lib/spotify.ts` creates configured `SpotifyWebApi` clients; extend it to add API calls as needed.
- `SessionProvider` wraps the app in `src/app/layout.tsx`, enabling client components to use `next-auth/react` hooks.

