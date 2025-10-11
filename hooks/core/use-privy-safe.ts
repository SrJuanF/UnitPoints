"use client";

import { useEffect, useState } from "react";
import type { PrivyInterface, User } from "@privy-io/react-auth";

// Safe defaults when Privy is not available
const DEFAULT_PRIVY_STATE = {
  ready: false,
  authenticated: false,
  user: null as User | null,
  login: () => {},
  logout: async () => {},
};

/**
 * Safe wrapper for Privy hooks that handles SSR and pre-mount states
 * Returns default values until Privy is mounted on the client
 */
export function usePrivySafe(): PrivyInterface {
  const [mounted, setMounted] = useState(false);
  const [privyModule, setPrivyModule] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    // Dynamically import Privy only on client
    import("@privy-io/react-auth")
      .then((module) => {
        setPrivyModule(module);
      })
      .catch(() => {
        console.warn("Failed to load Privy module");
      });
  }, []);

  // If not mounted or module not loaded, return defaults
  if (!mounted || !privyModule) {
    return DEFAULT_PRIVY_STATE as any;
  }

  // Try to use the actual Privy hook
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return privyModule.usePrivy();
  } catch (error) {
    // If Privy provider is not available, return defaults
    return DEFAULT_PRIVY_STATE as any;
  }
}
