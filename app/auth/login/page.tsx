"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Wallet, Mail, Shield, ArrowLeft } from "lucide-react";
import { LoadingScreen } from "@/components/loading-screen";

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated, ready, login, user } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (ready && isAuthenticated) {
      // All users go to unified dashboard
      console.log("✅ User authenticated, redirecting to /dashboard");
      router.push("/dashboard");
    }
  }, [ready, isAuthenticated, router]);

  const handleLogin = () => {
    login();
  };

  if (!ready) {
    return <LoadingScreen message="Inicializando autenticación..." />;
  }

  if (isAuthenticated) {
    return <LoadingScreen message="Redirigiendo al dashboard..." />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <div className="w-full max-w-md space-y-4">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/")}
          className="gap-2 hover:bg-background/80"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al Inicio
        </Button>

        <Card className="w-full">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-3xl font-bold">
              Welcome to UnitPoints
            </CardTitle>
            <CardDescription className="text-base">
              Sign in to access your rewards and participate in events
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleLogin}
              className="w-full h-12 text-base font-semibold"
              size="lg"
            >
              <Wallet className="mr-2 h-5 w-5" />
              Sign In with Privy
            </Button>

            <div className="space-y-3 pt-4 border-t">
              <p className="text-sm text-muted-foreground text-center">
                Sign in with:
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-3 rounded-lg border bg-card">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Email</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg border bg-card">
                  <Wallet className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Wallet</span>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                <Shield className="h-4 w-4 text-primary" />
                <p className="text-xs text-muted-foreground">
                  Secure authentication powered by Privy. Your keys, your
                  control.
                </p>
              </div>
            </div>

            <div className="pt-4 text-center">
              <p className="text-xs text-muted-foreground">
                New to UnitPoints?{" "}
                <a
                  href="/about"
                  className="text-primary hover:underline font-medium"
                >
                  Learn more
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
