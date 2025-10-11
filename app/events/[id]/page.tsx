"use client";

import { use, useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth, useToast } from "@/hooks";
import {
  Calendar,
  Building2,
  Trophy,
  Users,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  QrCode,
} from "lucide-react";
import Link from "next/link";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as EventManager from "@/hooks/contracts-frontend/scripts/eventManager";
import * as TokenAdministrator from "@/hooks/contracts-frontend/scripts/tokenAdministrator";

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { user } = useAuth();
  const eventId = parseInt(id);

  // Get event info from blockchain
  const eventInfo = EventManager.getEventInfo(
    CONTRACT_ADDRESSES.eventManager,
    BigInt(eventId)
  );

  if (eventInfo.isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <div className="container px-4 pt-32 pb-24 mx-auto">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">
                Loading event from blockchain...
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!eventInfo.data) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <Navbar />
        <div className="container px-4 pt-32 pb-24 mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Event Not Found</h1>
            <p className="text-muted-foreground mb-8">
              This event doesn't exist or hasn't been created yet.
            </p>
            <Link href={user?.role === "company" ? "/dashboard" : "/events"}>
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                {user?.role === "company"
                  ? "Back to Dashboard"
                  : "Back to Events"}
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const event = eventInfo.data as any[];
  const [
    eventIdData,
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
  const isUpcoming = startDateObj > now;
  const isOngoing = startDateObj <= now && endDateObj >= now;
  const isEnded = endDateObj < now;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container px-4 pt-32 pb-24 mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            href={user?.role === "company" ? "/dashboard" : "/events"}
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {user?.role === "company" ? "Back to Dashboard" : "Back to Events"}
          </Link>

          {/* Event Header */}
          <Card className="glass-surface border-primary/20 mb-8">
            <CardHeader>
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <CardTitle className="text-3xl md:text-4xl mb-4">
                    {String(name)}
                  </CardTitle>
                  <CardDescription className="text-lg">
                    {String(description)}
                  </CardDescription>
                </div>
                <div className="flex flex-col gap-2">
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
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Event Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Start Date</p>
                    <p className="text-muted-foreground">
                      {startDateObj.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">End Date</p>
                    <p className="text-muted-foreground">
                      {endDateObj.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Company</p>
                    <p className="text-muted-foreground font-mono text-sm">
                      {String(companyAddress)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Trophy className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Activities</p>
                    <p className="text-muted-foreground">
                      {activityIds?.length || 0} available
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Activities Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Event Activities</h2>

            {!activityIds || activityIds.length === 0 ? (
              <Card className="glass-surface border-primary/20">
                <CardContent className="p-12 text-center">
                  <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-xl text-muted-foreground mb-2">
                    No activities yet
                  </p>
                  <p className="text-sm text-muted-foreground">
                    The company will add activities soon
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {activityIds.map((activityId: bigint, index: number) => (
                  <ActivityCard
                    key={index}
                    eventId={BigInt(eventId)}
                    activityId={activityId}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

// Activity Card Component
function ActivityCard({
  eventId,
  activityId,
}: {
  eventId: bigint;
  activityId: bigint;
}) {
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [isParticipating, setIsParticipating] = useState(false);

  // Hook for participation
  const { participateInActivity } =
    TokenAdministrator.useParticipateInActivity();

  const activityInfo = EventManager.getActivityInfo(
    CONTRACT_ADDRESSES.eventManager,
    eventId,
    activityId
  );

  const handleParticipate = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please login to participate in activities",
        variant: "destructive",
      });
      return;
    }

    if (!CONTRACT_ADDRESSES.tokenAdministrator) {
      toast({
        title: "Error",
        description: "TokenAdministrator contract not configured",
        variant: "destructive",
      });
      return;
    }

    setIsParticipating(true);
    try {
      const activityName = String((activityInfo.data as any[])[2]);

      // For QR Scan activities, support is always true
      const hash = await participateInActivity(
        CONTRACT_ADDRESSES.tokenAdministrator,
        eventId,
        activityName,
        true
      );

      console.log("Participation transaction:", hash);

      toast({
        title: "Success!",
        description: `You've successfully participated! You'll receive ${String(
          (activityInfo.data as any[])[5]
        )} UPT tokens.`,
      });

      // Refetch activity info to update participant count
      await activityInfo.refetch?.();
    } catch (error: any) {
      console.error("Participation error:", error);
      toast({
        title: "Participation Failed",
        description: error.message || "Failed to participate in activity",
        variant: "destructive",
      });
    } finally {
      setIsParticipating(false);
    }
  };

  if (activityInfo.isLoading) {
    return (
      <Card className="glass-surface border-primary/20">
        <CardContent className="p-6">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  if (!activityInfo.data) return null;

  const activity = activityInfo.data as any[];
  const [
    actId,
    evId,
    name,
    description,
    activityType,
    pointsReward,
    maxParticipants,
    currentParticipants,
    isActive,
  ] = activity;

  const activityTypeNames = ["Redeem", "Earn", "Vote"];
  const isFull = Number(currentParticipants) >= Number(maxParticipants);

  return (
    <Card className="glass-surface border-primary/20 hover:border-primary/40 transition-all">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl">{String(name)}</CardTitle>
            <CardDescription>{String(description)}</CardDescription>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <Badge variant="outline" className="text-primary">
              {activityTypeNames[Number(activityType)] || "Earn"}
            </Badge>
            <div className="flex items-center gap-1 text-yellow-500">
              <Trophy className="h-4 w-4" />
              <span className="font-bold">{String(pointsReward)} UPT</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>
              {String(currentParticipants)} / {String(maxParticipants)}{" "}
              participants
            </span>
          </div>

          {isActive && !isFull ? (
            <Button
              size="sm"
              onClick={handleParticipate}
              disabled={isParticipating}
            >
              {isParticipating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <QrCode className="mr-2 h-4 w-4" />
                  Scan QR & Participate
                </>
              )}
            </Button>
          ) : isFull ? (
            <Badge variant="secondary">Full</Badge>
          ) : (
            <Badge variant="secondary">Inactive</Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
