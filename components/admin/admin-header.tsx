"use client"

import { Shield, AlertTriangle } from "lucide-react"

export function AdminHeader() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
          <Shield className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="font-display font-bold text-4xl">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Admin</span>{" "}
            Panel
          </h1>
          <p className="text-muted-foreground">Manage rewards and penalties for users</p>
        </div>
      </div>

      <div className="flex items-start gap-2 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
        <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-bold text-sm text-destructive">Admin Access Required</p>
          <p className="text-xs text-muted-foreground mt-1">
            Only authorized admin wallets can mint (reward) or burn (penalize) tokens. All actions are recorded
            on-chain.
          </p>
        </div>
      </div>
    </div>
  )
}
