// app/AuthButtons.js (A new file)
"use client"; // <-- This file IS a Client Component

import { signIn, signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <div>
      <button onClick={() => signOut()}>Sign Out</button>
    </div>
  );
}

export function SigninButton() {
  return (
    <div>
      <button onClick={() => signIn()}>Sign In</button>
    </div>
  );
}