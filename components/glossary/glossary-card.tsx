"use client"

import { Card } from "@/components/ui/card"
import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

interface GlossaryTerm {
  term: string
  definition: string
  category: string
  icon: string
}

export function GlossaryCard({ term }: { term: GlossaryTerm }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <Card className="p-4 cursor-pointer hover:shadow-lg transition-all" onClick={() => setIsExpanded(!isExpanded)}>
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{term.icon}</span>
            <h3 className="font-display font-bold text-lg">{term.term}</h3>
          </div>
          {isExpanded ? (
            <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          ) : (
            <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          )}
        </div>

        {isExpanded && (
          <div className="pt-2 border-t border-border">
            <p className="text-sm text-muted-foreground leading-relaxed">{term.definition}</p>
          </div>
        )}
      </div>
    </Card>
  )
}
