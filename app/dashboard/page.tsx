"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useCompany, useToast, useEvents } from "@/hooks";
import { Navbar } from "@/components/navbar";
import { SwitchNetworkButton } from "@/components/switch-network-button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Address } from "viem";
import { useAccount } from "wagmi";
import { usePrivy } from "@privy-io/react-auth";
import { CONTRACT_ADDRESSES } from "@/hooks/contracts-frontend/addresses";
import * as UserManager from "@/hooks/contracts-frontend/scripts/userManager";
import * as UPT from "@/hooks/contracts-frontend/scripts/unitPointsTokens";
import * as EventManager from "@/hooks/contracts-frontend/scripts/eventManager";
import { ActivityType } from "@/hooks/contracts-frontend/scripts/eventManager";
import {
  Building2,
  Loader2,
  User,
  Wallet,
  Plus,
  Calendar,
  TrendingUp,
  Trophy,
  ExternalLink,
  Search,
  X,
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
import { LoadingScreen } from "@/components/loading-screen";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const router = useRouter();
  const {
    user,
    isAuthenticated,
    ready,
    refetchCompanyStatus: refetchAuthCompanyStatus,
  } = useAuth();
  const { address } = useAccount();
  const { user: privyUser } = usePrivy();
  const { toast } = useToast();

  // Company data
  const {
    isActiveCompany,
    registerAsCompany,
    isRegistering,
    refetchCompanyStatus,
    isCheckingCompanyStatus,
    companyData,
    isLoadingCompanyData,
    companyEventIds,
    isLoadingCompanyEvents,
    refetchCompanyEvents,
  } = useCompany();

  const {
    createEvent,
    addActivity,
    loading: isCreatingEvent,
    totalEvents,
  } = useEvents();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [companyForm, setCompanyForm] = useState({
    name: "",
    description: "",
  });

  // Create event dialog state (for companies)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [eventForm, setEventForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
  });

  // Event filters state (for companies)
  const [eventSearchQuery, setEventSearchQuery] = useState("");
  const [eventStartDateFilter, setEventStartDateFilter] = useState("");
  const [eventEndDateFilter, setEventEndDateFilter] = useState("");

  const zero: Address = "0x0000000000000000000000000000000000000000";
  const wallet: Address = (address || user?.walletAddress || zero) as Address;

  // On-chain reads via scripts
  const reg = UserManager.isUserRegistered(
    CONTRACT_ADDRESSES.userManager,
    wallet
  );
  const bal = UPT.balanceOf(CONTRACT_ADDRESSES.unitPointsTokens, wallet);

  // Get company event IDs as array (with proper typing)
  const eventIdsArray: bigint[] = (companyEventIds || []) as bigint[];

  // Redirect to login if not authenticated (only after Privy is ready)
  useEffect(() => {
    if (ready && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [ready, isAuthenticated, router]);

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

      // Refetch company events to update the list
      await refetchCompanyEvents();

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

  const handleRegisterCompany = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Register company on blockchain
      const hash = await registerAsCompany(
        companyForm.name,
        companyForm.description
      );

      console.log("Company registration transaction:", hash);

      toast({
        title: "Transaction Submitted!",
        description: "Waiting for blockchain confirmation...",
      });

      setIsDialogOpen(false);
      setCompanyForm({ name: "", description: "" });

      // Wait for the transaction to be confirmed (increased wait time)
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Force refetch of company status in both hooks to update UI immediately
      console.log("Refetching company status...");
      const refetchResults = await Promise.all([
        refetchCompanyStatus?.(),
        refetchAuthCompanyStatus?.(),
      ]);

      console.log("Refetch results:", refetchResults);

      toast({
        title: "Success!",
        description: "Your company has been registered! Reloading...",
      });

      // Just reload the page to refresh company status
      setTimeout(() => {
        router.refresh();
      }, 1000);
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message || "Failed to register company",
        variant: "destructive",
      });
    }
  };

  // Show loading screen while Privy initializes
  if (!ready) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <LoadingScreen
          message="Inicializando autenticación..."
          fullScreen={false}
        />
      </main>
    );
  }

  // If not authenticated, return null (redirect happens in useEffect)
  if (!isAuthenticated) {
    return null;
  }

  // Show loading while checking company status
  if (isCheckingCompanyStatus) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <LoadingScreen message="Cargando dashboard..." fullScreen={false} />
      </main>
    );
  }

  // UNIFIED DASHBOARD - Renders different content based on role
  const isCompany = user?.role === "company" || isActiveCompany;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container px-4 py-20 mx-auto animate-fade-in max-w-6xl">
        <h1 className="font-display text-4xl font-bold mb-8">
          {isCompany ? "Company Dashboard" : "Dashboard"}
        </h1>

        {/* Network Switch Alert */}
        <SwitchNetworkButton />

        {/* COMPANY DASHBOARD */}
        {isCompany ? (
          <div className="space-y-8">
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
                        {user?.email || privyUser?.email?.address || "No email"}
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

            {/* Create Event Button */}
            <Card className="glass-surface border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Create New Event</span>
                  <Dialog
                    open={isCreateDialogOpen}
                    onOpenChange={setIsCreateDialogOpen}
                  >
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Event
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create New Event</DialogTitle>
                        <DialogDescription>
                          Set up a new event for participants to join
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleCreateEvent} className="space-y-4">
                        <div>
                          <Label htmlFor="eventName">Event Name</Label>
                          <Input
                            id="eventName"
                            value={eventForm.name}
                            onChange={(e) =>
                              setEventForm({
                                ...eventForm,
                                name: e.target.value,
                              })
                            }
                            placeholder="e.g., Tech Summit 2024"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="eventDescription">Description</Label>
                          <Textarea
                            id="eventDescription"
                            value={eventForm.description}
                            onChange={(e) =>
                              setEventForm({
                                ...eventForm,
                                description: e.target.value,
                              })
                            }
                            placeholder="Describe your event..."
                            required
                            rows={3}
                          />
                        </div>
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
                              setEventForm({
                                ...eventForm,
                                endDate: e.target.value,
                              })
                            }
                            required
                          />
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
                </CardTitle>
                <CardDescription>
                  Organize events and manage activities for participants
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  <div className="text-2xl font-bold text-green-600">
                    Active
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* My Events List */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-display font-bold">My Events</h2>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* Search by name */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by event name..."
                    value={eventSearchQuery}
                    onChange={(e) => setEventSearchQuery(e.target.value)}
                    className="pl-10 pr-10"
                  />
                  {eventSearchQuery && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0"
                      onClick={() => setEventSearchQuery("")}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                {/* Start Date Filter */}
                <div>
                  <Input
                    type="date"
                    placeholder="Start date from..."
                    value={eventStartDateFilter}
                    onChange={(e) => setEventStartDateFilter(e.target.value)}
                  />
                </div>

                {/* End Date Filter */}
                <div>
                  <Input
                    type="date"
                    placeholder="End date until..."
                    value={eventEndDateFilter}
                    onChange={(e) => setEventEndDateFilter(e.target.value)}
                  />
                </div>
              </div>

              {/* Clear Filters Button */}
              {(eventSearchQuery ||
                eventStartDateFilter ||
                eventEndDateFilter) && (
                <div className="mb-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEventSearchQuery("");
                      setEventStartDateFilter("");
                      setEventEndDateFilter("");
                    }}
                  >
                    <X className="mr-2 h-4 w-4" />
                    Clear Filters
                  </Button>
                </div>
              )}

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
                    <CompanyEventCard
                      key={eventId.toString()}
                      eventId={eventId}
                      searchQuery={eventSearchQuery}
                      startDateFilter={eventStartDateFilter}
                      endDateFilter={eventEndDateFilter}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* USER DASHBOARD */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Privy Account Info */}
            <Card className="glass-surface border-primary/20">
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">User ID</div>
                  <div className="font-mono text-xs break-all">
                    {privyUser?.id || "Not available"}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="text-sm">
                    {privyUser?.email?.address || "No email"}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">
                    Wallet Type
                  </div>
                  <div className="text-sm font-medium">
                    {privyUser?.wallet?.walletClientType === "privy"
                      ? "Embedded Wallet"
                      : privyUser?.wallet
                      ? "External Wallet"
                      : "No wallet connected"}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Blockchain Status */}
            <Card className="glass-surface border-primary/20">
              <CardHeader>
                <CardTitle>Blockchain Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">
                    Wallet Address
                  </div>
                  <div className="font-mono break-all text-xs">
                    {wallet !== zero ? wallet : "Not connected"}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Chain</div>
                  <div className="text-sm font-medium">Passet Hub Testnet</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">
                    Registration Status
                  </div>
                  <div className="font-semibold">
                    {reg.isLoading
                      ? "Checking..."
                      : reg.data
                      ? "✓ Registered"
                      : "Not registered"}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* UnitPoints Balance */}
            <Card className="glass-surface border-primary/20">
              <CardHeader>
                <CardTitle>UnitPoints Token</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">
                    Contract Address
                  </div>
                  <div className="font-mono break-all text-xs">
                    {CONTRACT_ADDRESSES.unitPointsTokens}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">
                    Your Balance
                  </div>
                  <div className="text-3xl font-bold text-primary">
                    {bal.isLoading
                      ? "Loading..."
                      : bal.data
                      ? bal.data.toString()
                      : "0"}{" "}
                    <span className="text-base text-muted-foreground">UPT</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Company Registration Card */}
            {!isActiveCompany && (
              <Card className="glass-surface border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Become a Company
                  </CardTitle>
                  <CardDescription>
                    Register your company to create and manage events
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full" size="lg">
                        <Building2 className="mr-2 h-4 w-4" />
                        Register as Company
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Register Your Company</DialogTitle>
                        <DialogDescription>
                          Fill in your company details to register on the
                          blockchain
                        </DialogDescription>
                      </DialogHeader>
                      <form
                        onSubmit={handleRegisterCompany}
                        className="space-y-4"
                      >
                        <div>
                          <Label htmlFor="companyName">Company Name</Label>
                          <Input
                            id="companyName"
                            value={companyForm.name}
                            onChange={(e) =>
                              setCompanyForm({
                                ...companyForm,
                                name: e.target.value,
                              })
                            }
                            placeholder="Acme Corporation"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="companyDescription">
                            Description
                          </Label>
                          <Textarea
                            id="companyDescription"
                            value={companyForm.description}
                            onChange={(e) =>
                              setCompanyForm({
                                ...companyForm,
                                description: e.target.value,
                              })
                            }
                            placeholder="Describe your company and what events you'll create..."
                            required
                            rows={4}
                          />
                        </div>
                        <Button
                          type="submit"
                          disabled={isRegistering}
                          className="w-full"
                          size="lg"
                        >
                          {isRegistering ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Registering on Blockchain...
                            </>
                          ) : (
                            "Register Company"
                          )}
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

// Company Event Card Component with Activity Management
function CompanyEventCard({
  eventId,
  searchQuery = "",
  startDateFilter = "",
  endDateFilter = "",
}: {
  eventId: bigint;
  searchQuery?: string;
  startDateFilter?: string;
  endDateFilter?: string;
}) {
  const { toast } = useToast();
  const { addActivity } = useEvents();
  const { address } = useAccount();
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
    return null;
  }

  // FILTER 2: Search by name
  if (
    searchQuery &&
    !String(name).toLowerCase().includes(searchQuery.toLowerCase())
  ) {
    return null;
  }

  // FILTER 3: Filter by start date range
  if (startDateFilter) {
    const filterStartDate = new Date(startDateFilter);
    if (startDateObj < filterStartDate) {
      return null;
    }
  }

  // FILTER 4: Filter by end date range
  if (endDateFilter) {
    const filterEndDate = new Date(endDateFilter);
    filterEndDate.setHours(23, 59, 59, 999); // End of day
    if (endDateObj > filterEndDate) {
      return null;
    }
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
                      rows={3}
                    />
                  </div>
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
                        <SelectValue placeholder="Select activity type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Attendance</SelectItem>
                        <SelectItem value="1">Competition</SelectItem>
                        <SelectItem value="2">Workshop</SelectItem>
                        <SelectItem value="3">Task</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pointsReward">Points Reward</Label>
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
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              {startDateObj.toLocaleDateString()} -{" "}
              {endDateObj.toLocaleDateString()}
            </span>
          </div>
          <Badge variant={isActive ? "default" : "secondary"}>
            {isActive ? "Active" : "Inactive"}
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Trophy className="h-4 w-4 text-yellow-500" />
          <span className="text-muted-foreground">
            {activityIds?.length || 0} Activities
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
