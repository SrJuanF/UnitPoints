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
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth, useWallet, useUserRegistry, useToast } from "@/hooks";
import { Navbar } from "@/components/navbar";
import { Mail, Wallet, ArrowRight, Building2 } from "lucide-react";
import { signAuthMessage } from "@/lib/web3-utils";

export default function SignupPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { connect, account, signer, isConnected } = useWallet();
  const { isRegistered, registerUser } = useUserRegistry();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isCompany, setIsCompany] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);

  // Web3 signup state
  const [web3Name, setWeb3Name] = useState("");
  const [web3IsCompany, setWeb3IsCompany] = useState(false);
  const [web3CompanyName, setWeb3CompanyName] = useState("");
  const [showWeb3Form, setShowWeb3Form] = useState(false);

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate OAuth signup
    setTimeout(() => {
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        role: (isCompany ? "company" : "user") as "company" | "user",
        walletAddress: undefined as string | undefined,
      };
      login(userData);
      toast({
        title: "Account created",
        description: "Welcome to UnitPoints!",
      });
      router.push(isCompany ? "/company/onboarding" : "/dashboard");
      setLoading(false);
    }, 1000);
  };

  const handleWeb3Connect = async () => {
    setLoading(true);
    try {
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

      if (!walletConnection.account) {
        throw new Error("Wallet connection failed");
      }

      const connectedAccount = walletConnection.account;
      console.log("[v0] Wallet connected:", connectedAccount);

      // Step 2: Check if already registered
      const registered = await isRegistered(connectedAccount);
      console.log("[v0] User registered:", registered);

      if (registered) {
        toast({
          title: "Account already exists",
          description: "Please login instead",
          variant: "destructive",
        });
        setLoading(false);
        router.push("/auth/login");
        return;
      }

      // Step 3: Show registration form
      setShowWeb3Form(true);
      toast({
        title: "Wallet connected",
        description: "Please complete your profile",
      });
    } catch (error: any) {
      console.error("[v0] Web3 connection error:", error);
      toast({
        title: "Connection failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWeb3Signup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!account || !signer) {
        throw new Error("Wallet not connected");
      }

      const displayName = web3IsCompany ? web3CompanyName : web3Name;

      // Step 1: Register user on-chain
      console.log("[v0] Registering user on-chain...");
      await registerUser(displayName, "", web3IsCompany ? "company" : "user");

      // Step 2: Sign authentication message
      const signature = await signAuthMessage(signer, account);
      console.log("[v0] Message signed successfully");

      // Step 3: Login with user data
      login({
        id: account,
        walletAddress: account,
        name: displayName,
        role: web3IsCompany ? "company" : "user",
        email: "",
      });

      toast({
        title: "Account created successfully",
        description: "Welcome to UnitPoints!",
      });

      // Redirect based on role
      router.push(web3IsCompany ? "/company/onboarding" : "/dashboard");
    } catch (error: any) {
      console.error("[v0] Web3 signup error:", error);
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
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Join UnitPoints
            </h1>
            <p className="text-muted-foreground">Start earning rewards today</p>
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
                  <CardTitle>Create Account</CardTitle>
                  <CardDescription>Sign up with your email</CardDescription>
                </CardHeader>
                <form onSubmit={handleEmailSignup}>
                  <CardContent className="space-y-5 pt-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>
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
                    <div className="flex items-center space-x-3 pt-2">
                      <Checkbox
                        id="company"
                        checked={isCompany}
                        onCheckedChange={(checked) =>
                          setIsCompany(checked as boolean)
                        }
                      />
                      <Label
                        htmlFor="company"
                        className="flex items-center gap-2 cursor-pointer text-sm"
                      >
                        <Building2 className="h-4 w-4" />
                        I'm registering as a company
                      </Label>
                    </div>
                    {isCompany && (
                      <div className="space-y-2">
                        <Label htmlFor="companyName">Company Name</Label>
                        <Input
                          id="companyName"
                          type="text"
                          placeholder="Acme Inc."
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          required={isCompany}
                          className="h-11"
                        />
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex flex-col gap-4 pt-6">
                    <Button
                      type="submit"
                      className="w-full h-11"
                      disabled={loading}
                    >
                      {loading ? "Creating account..." : "Sign Up"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <p className="text-sm text-muted-foreground text-center">
                      Already have an account?{" "}
                      <Link
                        href="/auth/login"
                        className="text-primary hover:underline font-medium"
                      >
                        Login
                      </Link>
                    </p>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>

            <TabsContent value="web3">
              <Card>
                <CardHeader className="space-y-1 pb-4">
                  <CardTitle>Web3 Signup</CardTitle>
                  <CardDescription>
                    {showWeb3Form
                      ? "Complete your profile"
                      : "Connect your MetaMask wallet"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="py-6">
                  {!showWeb3Form ? (
                    <div className="text-center space-y-6 py-4">
                      <Wallet className="h-16 w-16 mx-auto text-primary" />
                      <p className="text-sm text-muted-foreground px-4">
                        Connect your wallet to create an account with Web3
                      </p>
                      <Button
                        onClick={handleWeb3Connect}
                        disabled={loading}
                        size="lg"
                        className="w-full h-11"
                      >
                        {loading ? "Connecting..." : "Connect MetaMask"}
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleWeb3Signup} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="web3Name">Name</Label>
                        <Input
                          id="web3Name"
                          type="text"
                          placeholder="John Doe"
                          value={web3Name}
                          onChange={(e) => setWeb3Name(e.target.value)}
                          required={!web3IsCompany}
                          className="h-11"
                        />
                      </div>
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="web3Company"
                          checked={web3IsCompany}
                          onCheckedChange={(checked) =>
                            setWeb3IsCompany(checked as boolean)
                          }
                        />
                        <Label
                          htmlFor="web3Company"
                          className="flex items-center gap-2 cursor-pointer text-sm"
                        >
                          <Building2 className="h-4 w-4" />
                          I'm registering as a company
                        </Label>
                      </div>
                      {web3IsCompany && (
                        <div className="space-y-2">
                          <Label htmlFor="web3CompanyName">Company Name</Label>
                          <Input
                            id="web3CompanyName"
                            type="text"
                            placeholder="Acme Inc."
                            value={web3CompanyName}
                            onChange={(e) => setWeb3CompanyName(e.target.value)}
                            required={web3IsCompany}
                            className="h-11"
                          />
                        </div>
                      )}
                      <Button
                        type="submit"
                        className="w-full h-11 mt-6"
                        disabled={loading}
                      >
                        {loading
                          ? "Creating account..."
                          : "Complete Registration"}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  )}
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
