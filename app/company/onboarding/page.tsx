"use client";

import { useState } from "react";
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
import { Progress } from "@/components/ui/progress";
import { useAuth, useToast, useWallet } from "@/hooks";
import {
  Building2,
  CreditCard,
  TrendingUp,
  Megaphone,
  BarChart3,
  Coins,
  Check,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { HybridAuthService } from "@/hooks/core/hybrid-auth-service";
import { CONTRACT_ADDRESSES } from "@/lib/constants";

const STEPS = [
  { id: 1, title: "Welcome", icon: Building2 },
  { id: 2, title: "Business Plan", icon: TrendingUp },
  { id: 3, title: "Purchase Points", icon: CreditCard },
  { id: 4, title: "Additional Services", icon: Megaphone },
  { id: 5, title: "Complete", icon: Check },
];

export default function CompanyOnboardingPage() {
  const router = useRouter();
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const wallet = useWallet();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Initialize the hybrid auth service
  const [authService] = useState(
    () =>
      new HybridAuthService(
        "/api", // Your backend API base URL
        {
          auth: CONTRACT_ADDRESSES.AUTH,
          userRegistry: CONTRACT_ADDRESSES.USER_REGISTRY,
        }
      )
  );

  // Form state
  const [selectedPlan, setSelectedPlan] = useState<
    "free" | "pro" | "enterprise"
  >("free");
  const [pointsAmount, setPointsAmount] = useState(100000);
  const [sponsoredRewards, setSponsoredRewards] = useState(false);
  const [premiumAnalytics, setPremiumAnalytics] = useState(false);
  const [companyDescription, setCompanyDescription] = useState("");

  const progress = (currentStep / STEPS.length) * 100;

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    setLoading(true);

    try {
      // Step 1: Connect wallet if not already connected (for email-created accounts)
      if (!user?.walletAddress || user.isEmailAccount) {
        toast({
          title: "Connecting wallet...",
          description: "Please connect your MetaMask wallet to complete setup",
        });

        const walletConnection = await wallet.connect();

        if (
          !walletConnection ||
          !walletConnection.address ||
          !walletConnection.provider
        ) {
          throw new Error("Failed to connect wallet");
        }

        // Step 2: Register company on smart contract using HybridAuthService
        toast({
          title: "Registering company...",
          description: "Creating your company profile on the blockchain",
        });

        const result = await authService.registerWithMetaMask(
          {
            name: user?.name || "Company",
            email: user?.email || "",
            role: "company",
          },
          walletConnection.address,
          walletConnection.signer!
        );

        if (!result.success) {
          throw new Error(result.error || "Registration failed");
        }

        // Step 3: Update user with wallet address and mark as non-email account
        updateUser({
          ...user,
          walletAddress: walletConnection.address,
          isEmailAccount: false, // Now connected to blockchain
        });
      }

      // Step 4: Complete onboarding
      toast({
        title: "Onboarding complete!",
        description:
          "Welcome to UnitPoints. Your company is now registered on the blockchain!",
      });

      router.push("/company/dashboard");
    } catch (error: any) {
      console.error("Onboarding completion error:", error);
      toast({
        title: "Setup failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateMarkup = (points: number) => {
    const markup = 0.05; // 5% markup
    const basePrice = points / 100; // $1 per 100 points
    const markupAmount = basePrice * markup;
    return {
      basePrice,
      markupAmount,
      totalPrice: basePrice + markupAmount,
    };
  };

  const pricing = calculateMarkup(pointsAmount);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                return (
                  <div key={step.id} className="flex items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                        isCompleted
                          ? "bg-primary border-primary text-primary-foreground"
                          : isActive
                          ? "border-primary text-primary"
                          : "border-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    {index < STEPS.length - 1 && (
                      <div
                        className={`w-12 h-0.5 mx-2 ${
                          isCompleted ? "bg-primary" : "bg-muted"
                        } hidden md:block`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Content */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                {currentStep === 1 && "Welcome to UnitPoints"}
                {currentStep === 2 && "Choose Your Business Plan"}
                {currentStep === 3 && "Purchase Points"}
                {currentStep === 4 && "Additional Services"}
                {currentStep === 5 && "You're All Set!"}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && "Let's set up your company account"}
                {currentStep === 2 && "Select the plan that fits your needs"}
                {currentStep === 3 && "Buy points to reward your community"}
                {currentStep === 4 && "Enhance your UnitPoints experience"}
                {currentStep === 5 &&
                  "Start creating events and rewarding users"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Welcome */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary" />
                      How UnitPoints Works for Companies
                    </h3>
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                          1
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">
                            Purchase Points (3-7% markup)
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Buy UPT points to distribute as rewards. Example:
                            100,000 points = $1,050 (UnitPoints keeps $50)
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                          2
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">
                            Redemption Fee (0.5-1%)
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            When users redeem points, a small service fee
                            applies to maintain the ecosystem
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                          3
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">
                            Create Events & Activities
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Set up events with Earn, Redeem, and Vote activities
                            to engage your community
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">
                      Company Description (Optional)
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Tell us about your company..."
                      value={companyDescription}
                      onChange={(e) => setCompanyDescription(e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="bg-accent/50 border border-accent rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Coins className="h-5 w-5 text-accent-foreground mt-0.5" />
                      <div>
                        <h4 className="font-medium mb-1">
                          Future: Tokenization & Web3
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          UnitPoints is building towards full tokenization,
                          enabling point interoperability, liquidity, and
                          conversion to local currencies. Stay tuned!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Business Plan */}
              {currentStep === 2 && (
                <RadioGroup
                  value={selectedPlan}
                  onValueChange={(value: any) => setSelectedPlan(value)}
                >
                  <div className="space-y-4">
                    <div
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                        selectedPlan === "free"
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                      onClick={() => setSelectedPlan("free")}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <RadioGroupItem value="free" id="free" />
                            <Label
                              htmlFor="free"
                              className="text-lg font-semibold cursor-pointer"
                            >
                              Free / Basic
                            </Label>
                          </div>
                          <p className="text-muted-foreground mb-4">
                            Perfect for getting started
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Simple dashboard
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              One channel (QR codes)
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Basic analytics
                            </li>
                          </ul>
                        </div>
                        <div className="text-2xl font-bold">$0</div>
                      </div>
                    </div>

                    <div
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                        selectedPlan === "pro"
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                      onClick={() => setSelectedPlan("pro")}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <RadioGroupItem value="pro" id="pro" />
                            <Label
                              htmlFor="pro"
                              className="text-lg font-semibold cursor-pointer"
                            >
                              Pro
                            </Label>
                            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                              Popular
                            </span>
                          </div>
                          <p className="text-muted-foreground mb-4">
                            For growing businesses
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Multiple channels (QR, API, POS)
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Advanced dashboards
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Admin roles & permissions
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Priority support
                            </li>
                          </ul>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">$99</div>
                          <div className="text-sm text-muted-foreground">
                            /month
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                        selectedPlan === "enterprise"
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                      onClick={() => setSelectedPlan("enterprise")}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <RadioGroupItem
                              value="enterprise"
                              id="enterprise"
                            />
                            <Label
                              htmlFor="enterprise"
                              className="text-lg font-semibold cursor-pointer"
                            >
                              Enterprise
                            </Label>
                          </div>
                          <p className="text-muted-foreground mb-4">
                            For large organizations
                          </p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Predictive analytics & AI insights
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              White-label options
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Dedicated support team
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary" />
                              Custom integrations
                            </li>
                          </ul>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">Custom</div>
                          <div className="text-sm text-muted-foreground">
                            Contact us
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </RadioGroup>
              )}

              {/* Step 3: Purchase Points */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-6">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-secondary" />
                      Core Revenue: Points Purchase
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Purchase UPT points to distribute as rewards to your
                      community. UnitPoints applies a 3-7% markup to maintain
                      the platform.
                    </p>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="points">Number of Points</Label>
                        <Input
                          id="points"
                          type="number"
                          value={pointsAmount}
                          onChange={(e) =>
                            setPointsAmount(Number(e.target.value))
                          }
                          min={1000}
                          step={1000}
                        />
                      </div>

                      <div className="bg-background rounded-lg p-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Base Price
                          </span>
                          <span className="font-medium">
                            ${pricing.basePrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Platform Fee (5%)
                          </span>
                          <span className="font-medium text-secondary">
                            ${pricing.markupAmount.toFixed(2)}
                          </span>
                        </div>
                        <div className="border-t pt-2 flex justify-between">
                          <span className="font-semibold">Total Price</span>
                          <span className="font-bold text-lg">
                            ${pricing.totalPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <div className="bg-accent/50 border border-accent rounded-lg p-4">
                        <p className="text-sm">
                          <strong>Note:</strong> When users redeem points, a
                          0.5-1% service fee applies to maintain the ecosystem
                          and ensure smooth operations.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-sm text-muted-foreground">
                    You can purchase more points anytime from your company
                    dashboard
                  </div>
                </div>
              )}

              {/* Step 4: Additional Services */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                        sponsoredRewards
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                      onClick={() => setSponsoredRewards(!sponsoredRewards)}
                    >
                      <div className="flex items-start gap-4">
                        <Checkbox
                          id="sponsored"
                          checked={sponsoredRewards}
                          onCheckedChange={(checked) =>
                            setSponsoredRewards(checked as boolean)
                          }
                        />
                        <div className="flex-1">
                          <Label
                            htmlFor="sponsored"
                            className="text-lg font-semibold cursor-pointer flex items-center gap-2"
                          >
                            <Megaphone className="h-5 w-5 text-secondary" />
                            Sponsored Rewards (B2B2C Advertising)
                          </Label>
                          <p className="text-sm text-muted-foreground mt-2">
                            Highlight your rewards and activities in the app to
                            increase visibility and engagement. Pay to feature
                            your events at the top of user feeds.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                        premiumAnalytics
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                      onClick={() => setPremiumAnalytics(!premiumAnalytics)}
                    >
                      <div className="flex items-start gap-4">
                        <Checkbox
                          id="analytics"
                          checked={premiumAnalytics}
                          onCheckedChange={(checked) =>
                            setPremiumAnalytics(checked as boolean)
                          }
                        />
                        <div className="flex-1">
                          <Label
                            htmlFor="analytics"
                            className="text-lg font-semibold cursor-pointer flex items-center gap-2"
                          >
                            <BarChart3 className="h-5 w-5 text-accent" />
                            Premium Analytics
                          </Label>
                          <p className="text-sm text-muted-foreground mt-2">
                            Access advanced analytics packages including
                            consumption trends, participation metrics, ROI
                            dashboards, and predictive insights to optimize your
                            rewards strategy.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
                    You can enable or disable these services anytime from your
                    company settings
                  </div>
                </div>
              )}

              {/* Step 5: Complete */}
              {currentStep === 5 && (
                <div className="text-center space-y-6 py-8">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Check className="h-10 w-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">
                      Welcome to UnitPoints!
                    </h3>
                    <p className="text-muted-foreground">
                      Your company account is ready to go
                    </p>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-6 text-left max-w-md mx-auto">
                    <h4 className="font-semibold mb-4">Your Setup Summary:</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Business Plan:
                        </span>
                        <span className="font-medium capitalize">
                          {selectedPlan}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Points Balance:
                        </span>
                        <span className="font-medium">
                          {pointsAmount.toLocaleString()} UPT
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Sponsored Rewards:
                        </span>
                        <span className="font-medium">
                          {sponsoredRewards ? "Enabled" : "Disabled"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Premium Analytics:
                        </span>
                        <span className="font-medium">
                          {premiumAnalytics ? "Enabled" : "Disabled"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    Ready to create your first event and start rewarding your
                    community?
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                {currentStep < STEPS.length ? (
                  <Button onClick={handleNext}>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={handleComplete} disabled={loading}>
                    {loading ? "Setting up..." : "Go to Dashboard"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
