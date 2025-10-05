"use client";

export function DAOHeader() {
  return (
    <div className="vstack-sm">
      <div>
        <h1 className="section-title text-3xl md:text-4xl mb-1">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            DAO
          </span>{" "}
          Governance
        </h1>
        <p className="subheading-muted text-base md:text-lg max-w-2xl">
          Vote on proposals and shape the future of UnitPoints. One UPT = One
          Vote.
        </p>
      </div>
    </div>
  );
}
