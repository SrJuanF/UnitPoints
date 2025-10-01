"use client"

export function DAOHeader() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display font-bold text-4xl mb-2">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">DAO</span>{" "}
          Governance
        </h1>
        <p className="text-muted-foreground text-lg">
          Vote on proposals and shape the future of UnitPoints. One UPT = One Vote.
        </p>
      </div>
    </div>
  )
}
