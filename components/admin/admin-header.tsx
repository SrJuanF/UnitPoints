"use client";

import { Shield, AlertTriangle } from "lucide-react";

export function AdminHeader() {
  return (
    <div className="vstack-md">
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30">
          <Shield className="h-7 w-7 text-white" />
        </div>
        <div className="vstack-xs">
          <h1 className="section-title text-3xl md:text-4xl mb-1">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Admin
            </span>{" "}
            Panel
          </h1>
          <p className="subheading-muted">
            Manage rewards and penalties for users
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
        <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
        <div className="vstack-xs">
          <p className="font-semibold text-sm text-destructive">
            Admin Access Required
          </p>
          <p className="text-xs text-muted-foreground">
            Only authorized admin wallets can mint (reward) or burn (penalize)
            tokens. All actions are recorded on-chain.
          </p>
        </div>
      </div>
    </div>
  );
}
