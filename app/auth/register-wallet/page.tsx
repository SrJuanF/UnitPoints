"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth, useWallet, useToast } from "@/hooks";
import { Navbar } from "@/components/navbar";
import { User, Building2, ArrowRight } from "lucide-react";
import { HybridAuthService } from "@/lib/hybrid-auth-service";
import { CONTRACT_ADDRESSES } from "@/lib/constants";

export default function RegisterWalletPage() {
  const router = useRouter();
  const auth = useAuth();
  const wallet = useWallet();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isCompany, setIsCompany] = useState(false);
  const [loading, setLoading] = useState(false);

  // Initialize the hybrid auth service
  const [authService] = useState(
    () =>
      new HybridAuthService("http://localhost:3001", {
        auth: CONTRACT_ADDRESSES.AUTH,
        userRegistry: CONTRACT_ADDRESSES.USER_REGISTRY,
      })
  );

  // Redirect if no temp wallet address
  if (!auth.tempWalletAddress) {
    router.push("/auth/login");
    return null;
  }

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!wallet.signer) {
        throw new Error("Wallet not connected");
      }

      // Register user with MetaMask
      const result = await authService.registerWithMetaMask(
        name,
        isCompany ? "company" : "user"
      );

      if (result.success && result.user) {
        // Create a complete User object from the result
        const user = auth.createUserFromProfile(
          {
            id: result.user.walletAddress || auth.tempWalletAddress!,
            email: email || "", // Use provided email or empty string
            name: result.user.name || name,
            role: result.user.role as "user" | "company",
            isVerified: true, // MetaMask users are considered verified
            walletAddress: result.user.walletAddress || auth.tempWalletAddress!,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          false
        ); // false because this is a MetaMask account, not email

        auth.loginWithMetaMask(user);

        toast({
          title: "Registration successful",
          description: `Welcome to UnitPoints, ${result.user.name}!`,
        });

        // Redirect based on role
        if (result.user.role === "company") {
          router.push("/company/onboarding");
        } else {
          router.push("/dashboard");
        }
      } else {
        throw new Error(result.error || "Registration failed");
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      toast({
        title: "Registration failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Complete Registration
            </h1>
            <p className="text-muted-foreground text-sm">
              Your wallet is connected. Please complete your profile.
            </p>
          </div>

          <Card>
            <CardHeader className="space-y-1 pb-3">
              <CardTitle className="text-center text-xl">
                Register Account
              </CardTitle>
              <CardDescription className="text-center text-sm">
                Connected Wallet: {auth.tempWalletAddress?.slice(0, 6)}...
                {auth.tempWalletAddress?.slice(-4)}
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleRegistration}>
              <CardContent className="space-y-4 pt-2">
                <div className="flex items-center space-x-2 mb-3">
                  <Checkbox
                    id="company"
                    checked={isCompany}
                    onCheckedChange={(checked) =>
                      setIsCompany(checked as boolean)
                    }
                  />
                  <Label htmlFor="company" className="text-sm font-medium">
                    I'm registering as a company
                  </Label>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm">
                    {isCompany ? "Company Name" : "Full Name"}
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={
                      isCompany ? "Your company name" : "Your full name"
                    }
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm">
                    Email (Optional)
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3 pt-4">
                <Button
                  type="submit"
                  className="w-full h-11"
                  disabled={loading}
                >
                  <User className="mr-2 h-4 w-4" />
                  {loading ? "Registering..." : "Complete Registration"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By registering, you'll be able to earn UPT tokens and
                  participate in events.
                </p>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}
