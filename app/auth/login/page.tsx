"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth, useWallet, useToast } from "@/hooks";
import { Navbar } from "@/components/navbar";
import { Wallet } from "lucide-react";
import { HybridAuthService } from "@/lib/hybrid-auth-service";
import { CONTRACT_ADDRESSES } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const wallet = useWallet();
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Initialize the hybrid auth service
  const [authService] = useState(
    () =>
      new HybridAuthService(
        "http://localhost:3001", // Backend API base URL
        {
          auth: CONTRACT_ADDRESSES.AUTH,
          userRegistry: CONTRACT_ADDRESSES.USER_REGISTRY,
        }
      )
  );

  const handleWeb3Login = async () => {
    setLoading(true);
    try {
      console.log("[v0] Starting Web3 login...");

      // Connect to MetaMask
      const walletConnection = await wallet.connect();

      if (
        !walletConnection ||
        !walletConnection.address ||
        !walletConnection.provider
      ) {
        throw new Error("Failed to connect wallet. Please try again.");
      }

      // Use HybridAuthService for MetaMask login
      const result = await authService.loginWithMetaMask();

      if (result.success && result.user) {
        // Successfully logged in
        auth.loginWithMetaMask(result.user);

        toast({
          title: "Login successful",
          description: `Welcome back, ${result.user.name}!`,
        });

        // Redirect based on role
        if (result.user.role === "company") {
          router.push("/company/dashboard");
        } else {
          router.push("/dashboard");
        }
      } else if (result.needsRegistration) {
        // New wallet - needs registration
        auth.setTempWalletAddress(walletConnection.address);

        toast({
          title: "Registration required",
          description:
            "This wallet is not registered. Please complete your registration.",
        });

        // Redirect to a registration form or show modal
        router.push("/auth/register-wallet");
      } else {
        throw new Error(result.error || "Login failed");
      }
    } catch (error: any) {
      console.error("[v0] Web3 login error:", error);
      toast({
        title: "Login failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailLoading(true);

    try {
      const result = await authService.loginWithEmail(email, password);

      if (result.success && result.user) {
        // Successfully logged in - TODO: Update auth hook to handle UserProfile type
        toast({
          title: "Login successful",
          description: `Welcome back, ${
            result.user.name || result.user.email
          }!`,
        });

        // Redirect based on role
        if (result.user.role === "company") {
          router.push("/company/dashboard");
        } else {
          router.push("/dashboard");
        }
      } else {
        throw new Error(result.error || "Login failed");
      }
    } catch (error: any) {
      toast({
        title: "Login failed",
        description:
          error.message || "Please check your credentials and try again",
        variant: "destructive",
      });
    } finally {
      setEmailLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Welcome Back
            </h1>
            <p className="text-muted-foreground">
              Sign in to your UnitPoints account
            </p>
          </div>

          <Card>
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-center">Sign In</CardTitle>
              <CardDescription className="text-center">
                Choose your preferred sign-in method
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-2">
              <Tabs defaultValue="metamask" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="metamask">MetaMask</TabsTrigger>
                  <TabsTrigger value="email">Email</TabsTrigger>
                </TabsList>

                <TabsContent value="metamask" className="space-y-4 mt-6">
                  <div className="text-center">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mb-4">
                      <Wallet className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Connect with your MetaMask wallet for instant access
                    </p>
                  </div>

                  <Button
                    onClick={handleWeb3Login}
                    className="w-full h-12 text-lg"
                    disabled={loading || !wallet.isMetaMaskInstalled}
                  >
                    <Wallet className="mr-2 h-5 w-5" />
                    {loading ? "Connecting..." : "Connect MetaMask"}
                  </Button>

                  {!wallet.isMetaMaskInstalled && (
                    <p className="text-red-500 text-sm text-center">
                      MetaMask not installed. Please install MetaMask extension.
                    </p>
                  )}

                  <p className="text-xs text-muted-foreground text-center">
                    Make sure you're connected to Polkadot Asset Hub Testnet
                  </p>
                </TabsContent>

                <TabsContent value="email" className="space-y-4 mt-6">
                  <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="h-10 pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Eye className="h-4 w-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-11"
                      disabled={emailLoading}
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      {emailLoading ? "Signing in..." : "Sign In with Email"}
                    </Button>
                  </form>

                  <div className="text-center">
                    <Link
                      href="/auth/forgot-password"
                      className="text-sm text-primary hover:underline"
                    >
                      Forgot your password?
                    </Link>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  Don't have an account?
                </p>
                <Link href="/auth/signup">
                  <Button variant="outline" className="w-full h-11">
                    Create Account with Email
                  </Button>
                </Link>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </main>
  );
}
