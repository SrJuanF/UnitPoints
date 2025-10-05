"use client";

import { useToast } from "@/components/ui/use-toast";

// Wrapper to keep consistent naming across the app after refactor.
// Expose { toast, toasts, dismiss } matching original usage expectations.
export function useCustomToast() {
  const { toast, toasts, dismiss } = useToast();
  return { toast, toasts, dismiss };
}
