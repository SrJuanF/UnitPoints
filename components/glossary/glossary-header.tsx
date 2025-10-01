"use client"

import { BookOpen } from "lucide-react"

export function GlossaryHeader() {
  return (
    <div className="text-center space-y-4 mb-16">
      <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-primary to-secondary mb-4">
        <BookOpen className="h-8 w-8 text-white" />
      </div>
      <h1 className="font-display font-bold text-5xl">
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Glosario</span> Web3
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
        Your friendly guide to Web3 and Polkadot terminology
      </p>
    </div>
  )
}
