"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks";
import { Calendar, Search, Trophy } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/providers/language-provider";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as UserManager from "@/hooks/contracts-frontend/scripts/userManager";
import { useAccount } from "wagmi";

export default function EventsPage() {
  const { t } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribing, setSubscribing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const { address } = useAccount();

  // Mock events data for now
  const events = [
    {
      id: 1,
      name: "Community Hackathon",
      description: "Join our blockchain hackathon and win amazing prizes!",
      company: "0x123...",
      startDate: Date.now() / 1000,
      endDate: Date.now() / 1000 + 86400 * 7,
      isActive: true,
      image: "/community-event.png",
      totalRewards: 1000,
    },
  ];

  const displayEvents =
    user?.role === "company"
      ? events.filter((event) => {
          if (!user?.walletAddress) return false;
          return (
            event.company.toLowerCase() === user.walletAddress.toLowerCase()
          );
        })
      : events;

  const filteredEvents = displayEvents.filter(
    (event) =>
      event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubscribe = async (eventId: number) => {
    if (!isAuthenticated) {
      alert("Please login to subscribe to events");
      return;
    }

    setSubscribing(eventId);
    try {
      await UserManager.subscribeToEvent(
        CONTRACT_ADDRESSES.userManager,
        BigInt(eventId),
        (address ||
          "0x0000000000000000000000000000000000000000") as `0x${string}`
      );
      alert("Successfully subscribed to event!");
    } catch (error) {
      console.error("Error subscribing:", error);
      alert("Failed to subscribe. Please try again.");
    } finally {
      setSubscribing(null);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container px-4 pt-32 pb-24 mx-auto animate-fade-in">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6 text-glow leading-tight">
              {t("discoverEvents")}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance leading-relaxed">
              {t("joinExcitingEvents")}
            </p>
          </div>

          {/* Enhanced Search Bar */}
          <div
            className="relative mb-12 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/70 z-10" />
            <Input
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-3 text-lg glass-surface border-primary/20 focus:border-primary/50 transition-all duration-300"
            />
          </div>

          {/* Enhanced Events Grid */}
          {loading ? (
            <div className="text-center py-16 animate-fade-in">
              <p className="text-xl text-muted-foreground">Loading events...</p>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-16 animate-fade-in">
              <p className="text-xl text-muted-foreground">
                {searchQuery
                  ? "No events found matching your search"
                  : "No events available at the moment"}
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              {filteredEvents.map((event, index) => (
                <Card
                  key={event.id}
                  className="hover:border-primary/50 transition-all duration-300 overflow-hidden group hover-lift card-interactive glass-surface border-primary/20"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div className="relative h-48 w-full overflow-hidden bg-muted">
                    <Image
                      src={
                        event.image || "/placeholder.svg?height=400&width=600"
                      }
                      alt={event.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-gradient-to-r from-accent to-secondary text-white font-bold flex items-center gap-2 px-3 py-1 shadow-lg">
                        <Trophy className="h-4 w-4" />
                        {event.totalRewards} UPT
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-3">
                      <Badge
                        variant={event.isActive ? "default" : "secondary"}
                        className={
                          event.isActive
                            ? "bg-primary/20 text-primary border-primary/30"
                            : ""
                        }
                      >
                        {event.isActive ? "Active" : "Ended"}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-display text-glow">
                      {event.name}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 text-base leading-relaxed">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Calendar className="h-5 w-5 text-primary" />
                      <span className="font-medium">
                        {new Date(event.startDate * 1000).toLocaleDateString()}{" "}
                        - {new Date(event.endDate * 1000).toLocaleDateString()}
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-3 pt-4">
                    {user?.role === "company" ? (
                      <Button
                        variant="outline"
                        className="flex-1 glass-surface border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300"
                        asChild
                      >
                        <Link href={`/events/${event.id}`}>Manage Event</Link>
                      </Button>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          className="flex-1 glass-surface border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300"
                          asChild
                        >
                          <Link href={`/events/${event.id}`}>View Details</Link>
                        </Button>
                        <Button
                          onClick={() => handleSubscribe(event.id)}
                          disabled={subscribing === event.id}
                          className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg shadow-primary/30 transition-all duration-300 hover:shadow-xl"
                        >
                          {subscribing === event.id
                            ? "Subscribing..."
                            : "Subscribe"}
                        </Button>
                      </>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
