"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEvents, useAuth } from "@/hooks";
import type { Activity } from "@/hooks";
import {
  Calendar,
  Trophy,
  Vote,
  Gift,
  QrCode,
  ArrowLeft,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { QRScanner } from "@/components/events/qr-scanner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

const mockProposals = [
  {
    id: 1,
    title: "Increase Rewards for Top Contributors",
    description:
      "Proposal to increase reward amounts by 20% for activities with high participation",
    votesFor: 245,
    votesAgainst: 89,
    totalVotes: 334,
    status: "active",
    endDate: Date.now() + 86400000 * 3,
  },
  {
    id: 2,
    title: "Add New Activity Type: Quiz",
    description:
      "Introduce quiz-based activities to make learning more interactive",
    votesFor: 412,
    votesAgainst: 156,
    totalVotes: 568,
    status: "active",
    endDate: Date.now() + 86400000 * 5,
  },
];

export default function EventDetailPage() {
  const params = useParams();
  const eventId = Number(params.id);
  const { events, getEventActivities, participateInActivity } = useEvents();
  const { isAuthenticated } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<number | null>(null);

  const event = events.find((e) => e.id === eventId);

  useEffect(() => {
    const loadActivities = async () => {
      setLoading(true);
      const data = await getEventActivities(eventId);
      setActivities(data);
      setLoading(false);
    };
    loadActivities();
  }, [eventId]);

  const getActivityIcon = (type: number) => {
    switch (type) {
      case 0:
        return <Gift className="h-5 w-5" />;
      case 1:
        return <Trophy className="h-5 w-5" />;
      case 2:
        return <Vote className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const getActivityTypeName = (type: number) => {
    switch (type) {
      case 0:
        return "Redeem";
      case 1:
        return "Earn";
      case 2:
        return "Vote";
      default:
        return "Unknown";
    }
  };

  const handleScanQR = (activityId: number) => {
    setSelectedActivity(activityId);
    setShowQRScanner(true);
  };

  const handleQRScanned = async (qrCode: string) => {
    if (selectedActivity === null) return;

    try {
      await participateInActivity(selectedActivity, qrCode);
      alert("Successfully participated in activity!");
      setShowQRScanner(false);
      setSelectedActivity(null);
    } catch (error) {
      console.error("Error participating:", error);
      alert("Failed to participate. Please try again.");
    }
  };

  if (!event) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-24 pb-16">
          <p className="text-center text-muted-foreground">Event not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="relative h-64 md:h-96 w-full overflow-hidden">
        <Image
          src={event.image || "/placeholder.svg?height=600&width=1200"}
          alt={event.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container mx-auto">
            <Button
              variant="ghost"
              asChild
              className="mb-4 text-white hover:text-white hover:bg-white/20"
            >
              <Link href="/events">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Events
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-16 -mt-16 relative z-10">
        {/* Event Header */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <div className="flex gap-2">
                <Badge
                  variant={event.isActive ? "default" : "secondary"}
                  className="text-sm"
                >
                  {event.isActive ? "Active" : "Ended"}
                </Badge>
                <Badge variant="outline">
                  {event.company.slice(0, 6)}...{event.company.slice(-4)}
                </Badge>
              </div>
              <Badge className="bg-accent text-accent-foreground font-bold text-lg px-4 py-2">
                <Trophy className="h-5 w-5 mr-2" />
                {event.totalRewards} UPT Total Rewards
              </Badge>
            </div>
            <CardTitle className="text-3xl font-display">
              {event.name}
            </CardTitle>
            <CardDescription className="text-base">
              {event.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-5 w-5" />
              <span>
                {new Date(event.startDate * 1000).toLocaleDateString()} -{" "}
                {new Date(event.endDate * 1000).toLocaleDateString()}
              </span>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="activities" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="governance">Event Governance</TabsTrigger>
          </TabsList>

          <TabsContent value="activities">
            <div>
              <h2 className="text-2xl font-display font-bold mb-6">
                Activities
              </h2>
              {loading ? (
                <p className="text-center text-muted-foreground">
                  Loading activities...
                </p>
              ) : activities.length === 0 ? (
                <p className="text-center text-muted-foreground">
                  No activities available
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activities.map((activity) => (
                    <Card
                      key={activity.id}
                      className="hover:border-primary transition-colors"
                    >
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <Badge
                            variant="outline"
                            className="flex items-center gap-1"
                          >
                            {getActivityIcon(activity.activityType)}
                            {getActivityTypeName(activity.activityType)}
                          </Badge>
                          <Badge className="bg-accent text-accent-foreground font-bold text-base px-3 py-1">
                            <Trophy className="h-4 w-4 mr-1" />
                            {activity.rewardAmount} UPT
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">
                          {activity.name}
                        </CardTitle>
                        <CardDescription>
                          {activity.description}
                        </CardDescription>
                      </CardHeader>
                      <CardFooter>
                        {activity.activityType === 2 ? (
                          <Button
                            className="w-full"
                            disabled={!activity.isActive || !isAuthenticated}
                          >
                            Vote Now
                          </Button>
                        ) : (
                          <Button
                            className="w-full"
                            onClick={() => handleScanQR(activity.id)}
                            disabled={!activity.isActive || !isAuthenticated}
                          >
                            <QrCode className="mr-2 h-4 w-4" />
                            Scan QR Code
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="governance">
            <div>
              <h2 className="text-2xl font-display font-bold mb-6">
                Event Governance
              </h2>
              <p className="text-muted-foreground mb-6">
                Vote on proposals to shape this event. Your UPT tokens give you
                voting power.
              </p>

              <div className="space-y-6">
                {mockProposals.map((proposal) => {
                  const percentFor =
                    (proposal.votesFor / proposal.totalVotes) * 100;
                  const percentAgainst =
                    (proposal.votesAgainst / proposal.totalVotes) * 100;
                  const daysLeft = Math.ceil(
                    (proposal.endDate - Date.now()) / (1000 * 60 * 60 * 24)
                  );

                  return (
                    <Card
                      key={proposal.id}
                      className="hover:border-primary transition-colors"
                    >
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <Badge
                            variant={
                              proposal.status === "active"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {proposal.status === "active" ? "Active" : "Ended"}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {daysLeft} days left
                          </span>
                        </div>
                        <CardTitle className="text-xl">
                          {proposal.title}
                        </CardTitle>
                        <CardDescription>
                          {proposal.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-green-500 flex items-center gap-1">
                              <ThumbsUp className="h-4 w-4" />
                              For: {proposal.votesFor} ({percentFor.toFixed(1)}
                              %)
                            </span>
                            <span className="text-red-500 flex items-center gap-1">
                              <ThumbsDown className="h-4 w-4" />
                              Against: {proposal.votesAgainst} (
                              {percentAgainst.toFixed(1)}%)
                            </span>
                          </div>
                          <Progress value={percentFor} className="h-2" />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            className="flex-1 bg-green-600 hover:bg-green-700"
                            disabled={!isAuthenticated}
                          >
                            <ThumbsUp className="mr-2 h-4 w-4" />
                            Vote For
                          </Button>
                          <Button
                            variant="outline"
                            className="flex-1 border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent"
                            disabled={!isAuthenticated}
                          >
                            <ThumbsDown className="mr-2 h-4 w-4" />
                            Vote Against
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* QR Scanner Modal */}
      {showQRScanner && (
        <QRScanner
          onScan={handleQRScanned}
          onClose={() => {
            setShowQRScanner(false);
            setSelectedActivity(null);
          }}
        />
      )}
    </main>
  );
}
