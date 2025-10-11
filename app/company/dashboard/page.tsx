"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth, useCompany, useEvents, useToast } from "@/hooks";
import {
  Plus,
  Calendar,
  Building2,
  Loader2,
  TrendingUp,
  Trophy,
  ExternalLink,
  Wallet,
  User,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as EventManager from "@/hooks/contracts-frontend/scripts/eventManager";
import { ActivityType } from "@/hooks/contracts-frontend/scripts/eventManager";
import * as UPT from "@/hooks/contracts-frontend/scripts/unitPointsTokens";
import Link from "next/link";
import { LoadingScreen } from "@/components/loading-screen";
import { useAccount } from "wagmi";
import { Address } from "viem";

export default function CompanyDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const { address } = useAccount();

  // Wallet balance
  const zero: Address = "0x0000000000000000000000000000000000000000";
  const wallet: Address = (address || user?.walletAddress || zero) as Address;
  const bal = UPT.balanceOf(CONTRACT_ADDRESSES.unitPointsTokens, wallet);

  // Company data from blockchain
  const {
    isActiveCompany,
    isCheckingCompanyStatus,
    companyData,
    isLoadingCompanyData,
    companyEventIds,
    isLoadingCompanyEvents,
    registerAsCompany,
    isRegistering,
  } = useCompany();

  const { createEvent, addActivity, loading: isCreatingEvent } = useEvents();

  // Create event dialog state
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [eventForm, setEventForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    // Check if user has company role (blockchain verified)
    if (isAuthenticated && !isCheckingCompanyStatus && !isActiveCompany) {
      toast({
        title: "Access Denied",
        description:
          "You need to be registered as a company to access this page.",
        variant: "destructive",
      });
      router.push("/dashboard");
    }
  }, [isAuthenticated, isCheckingCompanyStatus, isActiveCompany, router]); // Removed 'toast' from dependencies

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await createEvent(
        eventForm.name,
        eventForm.description,
        1, // Sector ID always 1
        new Date(eventForm.startDate),
        new Date(eventForm.endDate)
      );

      toast({
        title: "Event Created",
        description: "Your event has been created successfully!",
      });

      setIsCreateDialogOpen(false);
      setEventForm({
        name: "",
        description: "",
        startDate: "",
        endDate: "",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create event",
        variant: "destructive",
      });
    }
  };

  // Handle company registration
  const handleRegisterCompany = async () => {
    const name = prompt("Enter company name:");
    const description = prompt("Enter company description:");

    if (!name || !description) return;

    try {
      await registerAsCompany(name, description);
      toast({
        title: "Registration Successful",
        description: "Your company has been registered!",
      });
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  // Show loading state
  if (isCheckingCompanyStatus) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <LoadingScreen
          message="Verificando rol de compañía..."
          fullScreen={false}
        />
      </main>
    );
  }

  // Show registration prompt if not a company
  if (!isActiveCompany) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-24 pb-16">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl">Register as Company</CardTitle>
              <CardDescription>
                You need to register as a company to access this dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handleRegisterCompany}
                disabled={isRegistering}
                size="lg"
                className="w-full"
              >
                {isRegistering ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Registering...
                  </>
                ) : (
                  <>
                    <Building2 className="mr-2 h-4 w-4" />
                    Register Company
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  const eventIdsArray = Array.isArray(companyEventIds) ? companyEventIds : [];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16">
        {/* User Info Card */}
        <Card className="mb-8 border-primary/20 bg-gradient-to-br from-background to-muted/20">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* User Info */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Usuario</p>
                  <p className="font-semibold">
                    {user?.name || "Company User"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {user?.email || "No email"}
                  </p>
                </div>
              </div>

              {/* Wallet Info */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Wallet className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Wallet</p>
                  <p className="font-mono text-sm font-semibold">
                    {address
                      ? `${address.slice(0, 6)}...${address.slice(-4)}`
                      : "Not connected"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Balance: {bal.data ? Number(bal.data) / 1e18 : 0} UPT
                  </p>
                </div>
              </div>

              {/* Company Role Badge */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-green-500/10">
                  <Building2 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rol</p>
                  <p className="font-semibold text-green-600">Company</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Verified on blockchain
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Dashboard Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Company Dashboard
            </h1>
            <p className="text-muted-foreground">
              {isLoadingCompanyData
                ? "Loading company data..."
                : companyData &&
                  Array.isArray(companyData) &&
                  companyData.length > 2
                ? `${companyData[1]} - ${companyData[2]}`
                : "Manage your events and activities"}
            </p>
          </div>

          <Dialog
            open={isCreateDialogOpen}
            onOpenChange={setIsCreateDialogOpen}
          >
            <DialogTrigger asChild>
              <Button size="lg">
                <Plus className="mr-2 h-4 w-4" />
                Create Event
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Event</DialogTitle>
                <DialogDescription>
                  Fill in the details to create a new event on the blockchain
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateEvent} className="space-y-4">
                <div>
                  <Label htmlFor="name">Event Name</Label>
                  <Input
                    id="name"
                    value={eventForm.name}
                    onChange={(e) =>
                      setEventForm({ ...eventForm, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={eventForm.description}
                    onChange={(e) =>
                      setEventForm({
                        ...eventForm,
                        description: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="datetime-local"
                      value={eventForm.startDate}
                      onChange={(e) =>
                        setEventForm({
                          ...eventForm,
                          startDate: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="datetime-local"
                      value={eventForm.endDate}
                      onChange={(e) =>
                        setEventForm({ ...eventForm, endDate: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isCreatingEvent}
                  className="w-full"
                >
                  {isCreatingEvent ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Event"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Company Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Events
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isLoadingCompanyEvents ? "..." : eventIdsArray.length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Events
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {/* TODO: Filter active events */}
                {isLoadingCompanyEvents ? "..." : eventIdsArray.length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Company Status
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Active</div>
            </CardContent>
          </Card>
        </div>

        {/* Events List */}
        <div>
          <h2 className="text-2xl font-display font-bold mb-6">My Events</h2>
          {isLoadingCompanyEvents ? (
            <Card className="p-8">
              <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            </Card>
          ) : eventIdsArray.length === 0 ? (
            <Card className="p-8">
              <p className="text-center text-muted-foreground">
                No events created yet. Click "Create Event" above to get
                started!
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {eventIdsArray.map((eventId) => (
                <EventCard key={eventId.toString()} eventId={eventId} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

// Event Card Component with Activity Management
function EventCard({ eventId }: { eventId: bigint }) {
  const { toast } = useToast();
  const { addActivity } = useEvents();
  const { address } = useAccount(); // Get current user's wallet
  const [isAddActivityOpen, setIsAddActivityOpen] = useState(false);
  const [activityForm, setActivityForm] = useState({
    name: "",
    description: "",
    activityType: "0",
    pointsReward: "",
    maxParticipants: "",
  });

  const eventInfo = EventManager.getEventInfo(
    CONTRACT_ADDRESSES.eventManager,
    eventId
  );

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await addActivity(
        Number(eventId),
        activityForm.name,
        activityForm.description,
        parseInt(activityForm.activityType) as ActivityType,
        parseInt(activityForm.pointsReward),
        parseInt(activityForm.maxParticipants)
      );

      toast({
        title: "Activity Added!",
        description: "The activity has been added to your event.",
      });

      setIsAddActivityOpen(false);
      setActivityForm({
        name: "",
        description: "",
        activityType: "0",
        pointsReward: "",
        maxParticipants: "",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add activity",
        variant: "destructive",
      });
    }
  };

  if (eventInfo.isLoading) {
    return (
      <Card>
        <CardContent className="p-8">
          <Loader2 className="h-6 w-6 animate-spin text-primary mx-auto" />
        </CardContent>
      </Card>
    );
  }

  if (!eventInfo.data) return null;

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

  // FILTER 1: Only show events owned by this company
  if (
    address &&
    String(companyAddress).toLowerCase() !== address.toLowerCase()
  ) {
    return null; // This event belongs to another company
  }

  // FILTER 2: Only show events within ±10 days from today
  const now = new Date();
  const tenDaysAgo = new Date(now);
  tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
  const tenDaysFromNow = new Date(now);
  tenDaysFromNow.setDate(tenDaysFromNow.getDate() + 10);

  // Hide events outside the date range
  if (endDateObj < tenDaysAgo || startDateObj > tenDaysFromNow) {
    return null;
  }

  return (
    <Card className="glass-surface border-primary/20">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <CardTitle className="text-2xl mb-2">{String(name)}</CardTitle>
            <CardDescription className="text-base">
              {String(description)}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Link href={`/events/${eventId.toString()}`}>
              <Button variant="outline" size="sm">
                <ExternalLink className="mr-2 h-4 w-4" />
                View Public Page
              </Button>
            </Link>
            <Dialog
              open={isAddActivityOpen}
              onOpenChange={setIsAddActivityOpen}
            >
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Activity
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add Activity to Event</DialogTitle>
                  <DialogDescription>
                    Create a new activity for participants to earn rewards
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddActivity} className="space-y-4">
                  <div>
                    <Label htmlFor="activityName">Activity Name</Label>
                    <Input
                      id="activityName"
                      value={activityForm.name}
                      onChange={(e) =>
                        setActivityForm({
                          ...activityForm,
                          name: e.target.value,
                        })
                      }
                      placeholder="e.g., Attend Opening Ceremony"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="activityDescription">Description</Label>
                    <Textarea
                      id="activityDescription"
                      value={activityForm.description}
                      onChange={(e) =>
                        setActivityForm({
                          ...activityForm,
                          description: e.target.value,
                        })
                      }
                      placeholder="Describe what participants need to do..."
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="activityType">Activity Type</Label>
                      <Select
                        value={activityForm.activityType}
                        onValueChange={(value) =>
                          setActivityForm({
                            ...activityForm,
                            activityType: value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Redeem (Use Points)</SelectItem>
                          <SelectItem value="1">Earn (Gain Points)</SelectItem>
                          <SelectItem value="2">Vote (Governance)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="pointsReward">Points (UPT)</Label>
                      <Input
                        id="pointsReward"
                        type="number"
                        value={activityForm.pointsReward}
                        onChange={(e) =>
                          setActivityForm({
                            ...activityForm,
                            pointsReward: e.target.value,
                          })
                        }
                        placeholder="100"
                        required
                        min="1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="maxParticipants">Max Participants</Label>
                    <Input
                      id="maxParticipants"
                      type="number"
                      value={activityForm.maxParticipants}
                      onChange={(e) =>
                        setActivityForm({
                          ...activityForm,
                          maxParticipants: e.target.value,
                        })
                      }
                      placeholder="50"
                      required
                      min="1"
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Add Activity
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Start Date</p>
            <p className="font-medium">{startDateObj.toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">End Date</p>
            <p className="font-medium">{endDateObj.toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Activities</p>
            <p className="font-medium flex items-center gap-1">
              <Trophy className="h-4 w-4 text-yellow-500" />
              {activityIds?.length || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <p className="font-medium text-green-600">
              {isActive ? "Active" : "Inactive"}
            </p>
          </div>
        </div>

        {/* Activities List */}
        {activityIds && activityIds.length > 0 && (
          <div className="pt-4 border-t">
            <h4 className="font-medium mb-3">Activities:</h4>
            <div className="space-y-2">
              {activityIds.map((activityId: bigint, index: number) => (
                <ActivityItem
                  key={index}
                  eventId={eventId}
                  activityId={activityId}
                />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Activity Item Component
function ActivityItem({
  eventId,
  activityId,
}: {
  eventId: bigint;
  activityId: bigint;
}) {
  const activityInfo = EventManager.getActivityInfo(
    CONTRACT_ADDRESSES.eventManager,
    eventId,
    activityId
  );

  if (activityInfo.isLoading) {
    return (
      <div className="flex items-center gap-2 p-3 border rounded-lg">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span className="text-sm text-muted-foreground">Loading...</span>
      </div>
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

  return (
    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors">
      <div className="flex-1">
        <p className="font-medium">{String(name)}</p>
        <p className="text-sm text-muted-foreground line-clamp-1">
          {String(description)}
        </p>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <span className="text-muted-foreground">
          {activityTypeNames[Number(activityType)] || "Earn"}
        </span>
        <span className="flex items-center gap-1 text-yellow-600 font-medium">
          <Trophy className="h-3 w-3" />
          {String(pointsReward)} UPT
        </span>
        <span className="text-muted-foreground">
          {String(currentParticipants)}/{String(maxParticipants)}
        </span>
      </div>
    </div>
  );
}
