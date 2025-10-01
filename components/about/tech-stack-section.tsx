"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const technologies = [
  { category: "Blockchain", items: ["Polkadot Asset Hub", "Solidity ^0.8.28", "ERC20", "Ethers.js"] },
  { category: "Frontend", items: ["Next.js", "React", "TypeScript", "TailwindCSS"] },
  { category: "Tools", items: ["MetaMask", "Blockscout", "Vercel", "kitdot"] },
  { category: "Features", items: ["DAO Governance", "Token Swaps", "Gamification", "Admin Panel"] },
]

export function TechStackSection() {
  return (
    <section>
      <div className="text-center mb-8">
        <h2 className="font-display font-bold text-3xl mb-2">Tech Stack</h2>
        <p className="text-muted-foreground">Built with modern Web3 technologies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {technologies.map((tech) => (
          <Card key={tech.category} className="p-6">
            <h3 className="font-display font-bold text-lg mb-4">{tech.category}</h3>
            <div className="flex flex-wrap gap-2">
              {tech.items.map((item) => (
                <Badge key={item} variant="secondary" className="bg-muted hover:bg-muted/80">
                  {item}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
