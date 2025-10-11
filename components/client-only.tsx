"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Component that only renders its children on the client-side
 * Prevents hydration mismatches for components that rely on client-only features
 */
export function ClientOnly({
  children,
  fallback = null,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
