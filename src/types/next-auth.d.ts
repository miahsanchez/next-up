import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    tokenType?: string;
    error?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    accessTokenExpires?: number;
    refreshToken?: string;
    tokenType?: string;
    scope?: string;
    error?: string;
  }
}

