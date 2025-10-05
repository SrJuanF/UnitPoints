"use client";

import type React from "react";

import { useState, useEffect } from "react";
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
import { useAuth, useEvents, useToast } from "@/hooks";
import { Plus, Calendar, Trophy, Edit } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function CompanyDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { events } = useEvents();
  const { toast } = useToast();

  // Removed create/edit/add activity state pending future implementation in useEvents

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "company") {
      router.push("/auth/login");
    }
  }, [isAuthenticated, user, router]);

  const companyEvents = events.filter(
    (event) =>
      event.company.toLowerCase() === user?.walletAddress?.toLowerCase()
  );

  // createEvent functionality pending hook support

  // editEvent functionality pending

  // addActivity functionality pending

  if (user?.role !== "company") return null;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Company Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage your events and activities
          </p>
        </div>

        {/* Creation & activity management UI temporarily removed until hook methods are implemented */}

        {/* My Events */}
        <div>
          <h2 className="text-2xl font-display font-bold mb-6">My Events</h2>
          {companyEvents.length === 0 ? (
            <Card className="p-8">
              <p className="text-center text-muted-foreground">
                No events created yet. Click "Create Event" above to get
                started!
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companyEvents.map((event) => (
                <Card key={event.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="line-clamp-1">
                          {event.name}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 mt-2">
                          {event.description}
                        </CardDescription>
                      </div>
                      {/* Edit functionality temporarily disabled */}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.startDate * 1000).toLocaleDateString()}{" "}
                        - {new Date(event.endDate * 1000).toLocaleDateString()}
                      </p>
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            event.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {event.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
