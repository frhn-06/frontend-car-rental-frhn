
"use client";

import { useEffect, useRef } from "react";
import { signOut } from "next-auth/react";

export default function ForceSignOut() {
  const hasSignedOut = useRef(false);

  useEffect(() => {
    if (hasSignedOut.current) return;

    hasSignedOut.current = true;

    signOut({
      callbackUrl: "/",
    });
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-muted-foreground">
        Sesi login berakhir. Mengarahkan ke halaman utama...
      </p>
    </div>
  );
}
