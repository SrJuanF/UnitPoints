"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth, useWallet, useUserRegistry, useToast } from "@/hooks";
import { Navbar } from "@/components/navbar";
import { Mail, Wallet, ArrowRight } from "lucide-react";
import { signAuthMessage } from "@/lib/web3-utils";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { connect, isConnected } = useWallet();
  const { isRegistered, getUserProfile } = useUserRegistry();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate OAuth login
    setTimeout(() => {
      login({
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split("@")[0],
        role: "user",
      });
      toast({
        title: "Login successful",
        description: "Welcome back to UnitPoints!",
      });
      router.push("/dashboard");
      setLoading(false);
    }, 1000);
  };

  const handleWeb3Login = async () => {
    setLoading(true);
    try {
      console.log("[v0] Starting Web3 login...");

      const walletConnection = await connect();

      if (walletConnection.error) {
        toast({
          title: "Connection failed",
          description: walletConnection.error,
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      if (!walletConnection.account || !walletConnection.signer) {
        throw new Error("Failed to connect wallet. Please try again.");
      }

      const { account, signer } = walletConnection;
      console.log("[v0] Wallet connected:", account);

      // Step 2: Check if user is registered
      console.log("[v0] Checking registration status...");
      const registered = await isRegistered(account);
      console.log("[v0] User registered:", registered);

      if (!registered) {
        toast({
          title: "Account not found",
          description: "Please sign up first to create an account",
          variant: "destructive",
        });
        setLoading(false);
        router.push("/auth/signup");
        return;
      }

      // Step 3: Get user info from contract
      console.log("[v0] Fetching user info...");
      const userInfo = await getUserProfile(account);
      console.log("[v0] User profile:", userInfo);

      // Step 4: Sign authentication message
      console.log("[v0] Requesting signature...");
      const signature = await signAuthMessage(signer, account);
      console.log("[v0] Message signed successfully");

      // Step 5: Login with user data
      if (!userInfo) {
        throw new Error("User profile not found");
      }

      login({
        id: account,
        walletAddress: account,
        name: userInfo.name,
        role: userInfo.role ?? "user",
        email: userInfo.email ?? "",
      });

      toast({
        title: "Login successful",
        description: `Welcome back, ${userInfo.name}!`,
      });

      // Redirect based on role
      router.push(
        userInfo.role === "company" ? "/company/dashboard" : "/dashboard"
      );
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

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Welcome Back
            </h1>
            <p className="text-muted-foreground">
              Login to continue earning UPT tokens
            </p>
          </div>

          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="email">
                <Mail className="h-4 w-4 mr-2" />
                Email
              </TabsTrigger>
              <TabsTrigger value="web3">
                <Wallet className="h-4 w-4 mr-2" />
                Web3
              </TabsTrigger>
            </TabsList>

            <TabsContent value="email">
              <Card>
                <CardHeader className="space-y-1 pb-4">
                  <CardTitle>Email Login</CardTitle>
                  <CardDescription>
                    Login with your email and password
                  </CardDescription>
                </CardHeader>
                <form onSubmit={handleEmailLogin}>
                  <CardContent className="space-y-5 pt-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-4 pt-6">
                    <Button
                      type="submit"
                      className="w-full h-11"
                      disabled={loading}
                    >
                      {loading ? "Logging in..." : "Login"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <p className="text-sm text-muted-foreground text-center">
                      {"Don't have an account? "}
                      <Link
                        href="/auth/signup"
                        className="text-primary hover:underline font-medium"
                      >
                        Sign up
                      </Link>
                    </p>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>

            <TabsContent value="web3">
              <Card>
                <CardHeader className="space-y-1 pb-4">
                  <CardTitle>Web3 Login</CardTitle>
                  <CardDescription>
                    Connect your MetaMask wallet to login
                  </CardDescription>
                </CardHeader>
                <CardContent className="py-8">
                  <div className="text-center space-y-6">
                    <Wallet className="h-16 w-16 mx-auto text-primary" />
                    <p className="text-sm text-muted-foreground px-4">
                      Connect your wallet and sign a message to authenticate
                    </p>
                    <Button
                      onClick={handleWeb3Login}
                      disabled={loading}
                      size="lg"
                      className="w-full h-11"
                    >
                      {loading
                        ? "Connecting..."
                        : isConnected
                        ? "Sign Message to Login"
                        : "Connect MetaMask"}
                    </Button>
                  </div>
                </CardContent>
                <CardFooter className="pt-4">
                  <p className="text-xs text-muted-foreground text-center w-full">
                    Make sure you're connected to Polkadot Asset Hub Testnet
                  </p>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </main>
  );
}
