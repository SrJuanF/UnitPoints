"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Twitter, Linkedin } from "lucide-react"

const team = [
  {
    name: "Alex Rivera",
    role: "Blockchain Developer",
    bio: "Smart contract specialist with 5+ years in Web3. Passionate about building decentralized systems.",
    avatar: "/developer-working.png",
  },
  {
    name: "Sofia Martinez",
    role: "Frontend Engineer",
    bio: "UI/UX enthusiast creating beautiful and intuitive Web3 experiences for everyone.",
    avatar: "/diverse-designers-brainstorming.png",
  },
  {
    name: "Carlos Mendoza",
    role: "Product Manager",
    bio: "Community builder focused on creating tools that empower users and foster collaboration.",
    avatar: "/diverse-team-manager.png",
  },
]

export function TeamSection() {
  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <h2 className="font-display font-bold text-3xl mb-2">Meet the Team</h2>
        <p className="text-muted-foreground">The people behind UnitPoints</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {team.map((member) => (
          <Card key={member.name} className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <img
                src={member.avatar || "/placeholder.svg"}
                alt={member.name}
                className="h-24 w-24 rounded-full mx-auto object-cover border-4 border-primary/20"
              />
              <div>
                <h3 className="font-display font-bold text-xl">{member.name}</h3>
                <p className="text-sm text-primary font-medium">{member.role}</p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              <div className="flex items-center justify-center gap-2">
                <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
