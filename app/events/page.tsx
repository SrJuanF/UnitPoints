"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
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
import { useAuth, useEvents } from "@/hooks";
import { Calendar, Search, Trophy, Loader2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as EventManager from "@/hooks/contracts-frontend/scripts/eventManager";

// Component to display a single event card with blockchain data
function EventCard({
  eventId,
  searchQuery = "",
  onVisibilityChange,
}: {
  eventId: number;
  searchQuery?: string;
  onVisibilityChange?: (eventId: number, isVisible: boolean) => void;
}) {
  const eventInfo = EventManager.getEventInfo(
    CONTRACT_ADDRESSES.eventManager,
    BigInt(eventId)
  );

  // Track visibility based on filters
  useEffect(() => {
    if (eventInfo.data && onVisibilityChange) {
      const event = eventInfo.data as any[];
      const [
        id,
        companyAddress,
        name,
        description,
        sectorId,
        startDate,
        endDate,
        isActive,
        activityIds,
      ] = event;

      const startDateObj = new Date(Number(startDate) * 1000);
      const endDateObj = new Date(Number(endDate) * 1000);
      const now = new Date();

      // Check date filter (±10 days)
      const tenDaysAgo = new Date(now);
      tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
      const tenDaysFromNow = new Date(now);
      tenDaysFromNow.setDate(tenDaysFromNow.getDate() + 10);

      const passesDateFilter = !(
        endDateObj < tenDaysAgo || startDateObj > tenDaysFromNow
      );
      const passesSearchFilter =
        !searchQuery ||
        String(name).toLowerCase().includes(searchQuery.toLowerCase());

      onVisibilityChange(eventId, passesDateFilter && passesSearchFilter);
    }
  }, [eventInfo.data, searchQuery, eventId, onVisibilityChange]);

  if (eventInfo.isLoading) {
    return (
      <Card className="glass-surface border-primary/20">
        <CardContent className="p-8">
          <div className="flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!eventInfo.data) {
    return null;
  }

  const event = eventInfo.data as any[];
  const [
    id,
    companyAddress,
    name,
    description,
    sectorId,
    startDate,
    endDate,
    isActive,
    activityIds,
  ] = event;

  const startDateObj = new Date(Number(startDate) * 1000);
  const endDateObj = new Date(Number(endDate) * 1000);
  const now = new Date();

  // Check date filter (±10 days)
  const tenDaysAgo = new Date(now);
  tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
  const tenDaysFromNow = new Date(now);
  tenDaysFromNow.setDate(tenDaysFromNow.getDate() + 10);

  // Hide events outside the date range
  if (endDateObj < tenDaysAgo || startDateObj > tenDaysFromNow) {
    return null;
  }

  // Filter by search query (name)
  if (
    searchQuery &&
    !String(name).toLowerCase().includes(searchQuery.toLowerCase())
  ) {
    return null;
  }

  const isUpcoming = startDateObj > now;
  const isOngoing = startDateObj <= now && endDateObj >= now;
  const isEnded = endDateObj < now;

  return (
    <Card className="hover:border-primary/50 transition-all duration-300 group hover-lift glass-surface border-primary/20">
      <CardHeader>
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
              {String(name)}
            </CardTitle>
            <CardDescription className="line-clamp-2">
              {String(description)}
            </CardDescription>
          </div>
          <Badge
            variant={isActive ? "default" : "secondary"}
            className={
              isActive
                ? "bg-green-500/20 text-green-600 border-green-500/30"
                : "bg-gray-500/20 text-gray-600"
            }
          >
            {isActive ? "Active" : "Inactive"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>
            {startDateObj.toLocaleDateString()} -{" "}
            {endDateObj.toLocaleDateString()}
          </span>
        </div>

        {isUpcoming && (
          <Badge className="bg-blue-500/20 text-blue-600 border-blue-500/30">
            Upcoming
          </Badge>
        )}
        {isOngoing && (
          <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
            Ongoing
          </Badge>
        )}
        {isEnded && (
          <Badge className="bg-gray-500/20 text-gray-600 border-gray-500/30">
            Ended
          </Badge>
        )}

        <div className="flex items-center gap-2 text-sm">
          <Trophy className="h-4 w-4 text-yellow-500" />
          <span className="text-muted-foreground">
            {activityIds?.length || 0} Activities
          </span>
        </div>

        <div className="text-xs text-muted-foreground font-mono truncate">
          Company: {String(companyAddress).slice(0, 10)}...
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/events/${eventId}`} className="w-full">
          <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
            View Details
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

export default function EventsPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const { totalEvents, isLoadingTotal } = useEvents();
  const [visibleEvents, setVisibleEvents] = useState<Set<number>>(new Set());

  // Redirect companies to dashboard - they should only see their own events
  useEffect(() => {
    if (isAuthenticated && user?.role === "company") {
      router.push("/dashboard");
    }
  }, [isAuthenticated, user?.role, router]);

  // Don't render anything while redirecting
  if (isAuthenticated && user?.role === "company") {
    return null;
  }

  // Generate array of event IDs to display
  const eventIds = Array.from({ length: totalEvents }, (_, i) => i);

  // Handler to track visible events
  const handleVisibilityChange = (eventId: number, isVisible: boolean) => {
    setVisibleEvents((prev) => {
      const newSet = new Set(prev);
      if (isVisible) {
        newSet.add(eventId);
      } else {
        newSet.delete(eventId);
      }
      return newSet;
    });
  };

  const visibleEventCount = visibleEvents.size;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container px-4 pt-32 pb-24 mx-auto animate-fade-in">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6 text-glow leading-tight">
              Discover Events
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance leading-relaxed">
              Join exciting blockchain events and earn rewards
            </p>
          </div>

          {/* Search Bar */}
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

          {/* Event Counter */}
          <div className="mb-8 text-center">
            <p className="text-lg text-muted-foreground">
              {isLoadingTotal ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading events...
                </span>
              ) : (
                <span>
                  {visibleEventCount}{" "}
                  {visibleEventCount === 1 ? "event" : "events"} available
                </span>
              )}
            </p>
          </div>

          {/* Events Grid */}
          {isLoadingTotal ? (
            <div className="text-center py-16 animate-fade-in">
              <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">
                Loading events from blockchain...
              </p>
            </div>
          ) : totalEvents === 0 ? (
            <div className="text-center py-16 animate-fade-in">
              <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-xl text-muted-foreground mb-4">
                No events available yet
              </p>
              {user?.role === "company" && (
                <Link href="/dashboard">
                  <Button>Create Your First Event</Button>
                </Link>
              )}
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in items-start"
              style={{ animationDelay: "0.4s" }}
            >
              {eventIds.map((eventId, index) => (
                <div
                  key={eventId}
                  className="animate-fade-in"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <EventCard
                    eventId={eventId}
                    searchQuery={searchQuery}
                    onVisibilityChange={handleVisibilityChange}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
