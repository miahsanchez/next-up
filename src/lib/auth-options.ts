import SpotifyProvider from "next-auth/providers/spotify";
import type { JWT } from "next-auth/jwt";
import type { NextAuthOptions } from "next-auth";
import { getSpotifyApi, SPOTIFY_SCOPES } from "./spotify";

const scopes = SPOTIFY_SCOPES.join(" ");
const spotifyClientId = process.env.SPOTIFY_CLIENT_ID;
const spotifyClientSecret = process.env.SPOTIFY_CLIENT_SECRET;
const nextAuthSecret = process.env.NEXTAUTH_SECRET;

if (!spotifyClientId || !spotifyClientSecret) {
  throw new Error("Missing Spotify credentials. Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in your environment.");
}

if (!nextAuthSecret) {
  console.warn("NEXTAUTH_SECRET is not set. Sessions may be insecure in production.");
}

type ExtendedToken = JWT & {
  accessToken: string;
  accessTokenExpires: number;
  refreshToken: string;
  tokenType: string;
  scope?: string;
  error?: string;
};

async function refreshAccessToken(token: ExtendedToken): Promise<ExtendedToken> {
  try {
    const spotifyApi = getSpotifyApi(token.accessToken, token.refreshToken);
    const { body } = await spotifyApi.refreshAccessToken();

    return {
      ...token,
      accessToken: body.access_token,
      accessTokenExpires: Date.now() + body.expires_in * 1000,
      refreshToken: body.refresh_token ?? token.refreshToken,
      tokenType: body.token_type ?? token.tokenType,
      scope: body.scope ?? token.scope,
      error: undefined
    };
  } catch (error) {
    console.error("Error refreshing access token", error);

    return {
      ...token,
      error: "RefreshAccessTokenError"
    };
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    SpotifyProvider({
      clientId: spotifyClientId,
      clientSecret: spotifyClientSecret,
      authorization: {
        params: {
          scope: scopes,
          prompt: "consent",
          show_dialog: "true"
        }
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        return {
          accessToken: account.access_token ?? "",
          accessTokenExpires: Date.now() + (account.expires_in ?? 3600) * 1000,
          refreshToken: account.refresh_token ?? "",
          tokenType: account.token_type ?? "Bearer",
          scope: account.scope
        } satisfies ExtendedToken;
      }

      const extendedToken = token as ExtendedToken;

      if (Date.now() < extendedToken.accessTokenExpires) {
        return extendedToken;
      }

      return await refreshAccessToken(extendedToken);
    },
    async session({ session, token }) {
      const extendedToken = token as ExtendedToken;
      session.accessToken = extendedToken.accessToken;
      session.tokenType = extendedToken.tokenType;
      session.error = extendedToken.error;
      return session;
    }
  }
};

