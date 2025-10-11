"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Wrapper that only renders children on the client after mount
 * This prevents Privy hooks from being called during SSR
 */
export function PrivyClientWrapper({ children }: { children: ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return <>{children}</>;
}
