"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface PrivyReadyContextType {
  isReady: boolean;
}

const PrivyReadyContext = createContext<PrivyReadyContextType>({
  isReady: false,
});

export function PrivyReadyProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Only mark as ready after the client has mounted
    setIsReady(true);
  }, []);

  return (
    <PrivyReadyContext.Provider value={{ isReady }}>
      {children}
    </PrivyReadyContext.Provider>
  );
}

export function usePrivyReady() {
  return useContext(PrivyReadyContext);
}
