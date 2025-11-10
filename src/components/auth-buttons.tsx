"use client";

import { signIn, signOut } from "next-auth/react";

type ButtonProps = {
  className?: string;
};

export function SignInButton({ className }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={() => signIn("spotify")}
      className={className}
    >
      Continue with Spotify
    </button>
  );
}

export function SignOutButton({ className }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className={className}
    >
      Sign out
    </button>
  );
}

