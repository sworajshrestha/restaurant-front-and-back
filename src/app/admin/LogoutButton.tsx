"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/' })}
      className="w-full block p-2 rounded bg-red-50 text-red-600 hover:bg-red-100 text-center"
    >
      Logout
    </button>
  );
}
