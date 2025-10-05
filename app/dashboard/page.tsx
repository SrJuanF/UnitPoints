"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks";
import { Navbar } from "@/components/navbar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { XPProgressCard } from "@/components/dashboard/xp-progress-card";
import { BadgesCard } from "@/components/dashboard/badges-card";
import { NotificationsCard } from "@/components/dashboard/notifications-card";
import { LeaderboardCard } from "@/components/dashboard/leaderboard-card";
import { QuickActionsCard } from "@/components/dashboard/quick-actions-card";
import { StatsCard } from "@/components/dashboard/stats-card";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
    } else if (user?.role === "company") {
      router.push("/company/dashboard");
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.role === "company") {
    return null;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container px-4 py-20 mx-auto animate-fade-in">
        <DashboardHeader />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div
              className="animate-slide-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              <XPProgressCard />
            </div>
            <div
              className="animate-slide-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <StatsCard />
            </div>
            <div
              className="animate-slide-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              <BadgesCard />
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            <div
              className="animate-slide-in-right"
              style={{ animationDelay: "0.1s" }}
            >
              <QuickActionsCard />
            </div>
            <div
              className="animate-slide-in-right"
              style={{ animationDelay: "0.2s" }}
            >
              <NotificationsCard />
            </div>
            <div
              className="animate-slide-in-right"
              style={{ animationDelay: "0.3s" }}
            >
              <LeaderboardCard />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
