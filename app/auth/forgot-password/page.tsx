"use client";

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
import { useToast } from "@/hooks";
import { Navbar } from "@/components/navbar";
import { Mail, ArrowRight, CheckCircle, ArrowLeft } from "lucide-react";
import { HybridAuthService } from "@/lib/hybrid-auth-service";
import { CONTRACT_ADDRESSES } from "@/lib/constants";

type ResetStep = "email" | "code" | "success";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState<ResetStep>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Initialize the hybrid auth service
  const [authService] = useState(
    () =>
      new HybridAuthService("http://localhost:3001", {
        auth: CONTRACT_ADDRESSES.AUTH,
        userRegistry: CONTRACT_ADDRESSES.USER_REGISTRY,
      })
  );

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await authService.requestPasswordReset(email);

      if (result.success) {
        setCurrentStep("code");
        toast({
          title: "Reset code sent",
          description: "Check your email for the password reset code.",
        });
      } else {
        throw new Error(result.error || "Failed to send reset code");
      }
    } catch (err: any) {
      toast({
        title: "Failed to send reset code",
        description: err.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast({
        title: "Password mismatch",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const result = await authService.resetPassword(email, code, newPassword);

      if (result.success) {
        setCurrentStep("success");
        toast({
          title: "Password reset successful",
          description: "Your password has been updated.",
        });
      } else {
        throw new Error(result.error || "Failed to reset password");
      }
    } catch (err: any) {
      toast({
        title: "Failed to reset password",
        description: err.message || "Please check your code and try again",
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
          {currentStep === "email" && (
            <>
              <div className="text-center mb-6">
                <h1 className="text-3xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Reset Password
                </h1>
                <p className="text-muted-foreground text-sm">
                  Enter your email to receive a reset code
                </p>
              </div>

              <Card>
                <CardHeader className="space-y-1 pb-4">
                  <CardTitle className="text-center">
                    Forgot Password?
                  </CardTitle>
                  <CardDescription className="text-center">
                    We'll send you a code to reset your password
                  </CardDescription>
                </CardHeader>
                <form onSubmit={handleRequestReset}>
                  <CardContent className="space-y-4 pt-2">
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
                  </CardContent>
                  <CardFooter className="flex flex-col gap-3 pt-4">
                    <Button
                      type="submit"
                      className="w-full h-11"
                      disabled={loading}
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      {loading ? "Sending..." : "Send Reset Code"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Link href="/auth/login">
                      <Button variant="outline" className="w-full h-11">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Login
                      </Button>
                    </Link>
                  </CardFooter>
                </form>
              </Card>
            </>
          )}

          {currentStep === "code" && (
            <>
              <div className="text-center mb-6">
                <h1 className="text-3xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Enter Reset Code
                </h1>
                <p className="text-muted-foreground text-sm">
                  We've sent a reset code to {email}
                </p>
              </div>

              <Card>
                <CardHeader className="space-y-1 pb-4">
                  <CardTitle className="text-center">
                    Reset Your Password
                  </CardTitle>
                  <CardDescription className="text-center">
                    Enter the code and your new password
                  </CardDescription>
                </CardHeader>
                <form onSubmit={handleResetPassword}>
                  <CardContent className="space-y-4 pt-2">
                    <div className="space-y-2">
                      <Label htmlFor="code">Reset Code</Label>
                      <Input
                        id="code"
                        type="text"
                        placeholder="123456"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        required
                        maxLength={6}
                        className="h-10 text-center text-lg tracking-widest"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        className="h-10"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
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
                      <CheckCircle className="mr-2 h-4 w-4" />
                      {loading ? "Resetting..." : "Reset Password"}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </>
          )}

          {currentStep === "success" && (
            <>
              <div className="text-center mb-6">
                <h1 className="text-3xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Password Reset!
                </h1>
                <p className="text-muted-foreground text-sm">
                  Your password has been successfully updated
                </p>
              </div>

              <Card>
                <CardContent className="pt-6 pb-6 text-center">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Success!</h3>
                  <p className="text-muted-foreground mb-4">
                    You can now sign in with your new password.
                  </p>
                  <Button
                    onClick={() => router.push("/auth/login")}
                    className="w-full"
                  >
                    Continue to Login
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
