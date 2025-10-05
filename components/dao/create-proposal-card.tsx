"use client";

import type React from "react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks";

export function CreateProposalCard() {
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    // Simulate proposal creation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsCreating(false);
    toast({
      title: "Proposal Created!",
      description: "Your proposal has been submitted for voting.",
    });
  };

  return (
    <Card className="p-6 sticky top-24">
      <div className="flex items-center gap-2 mb-4">
        <PlusCircle className="h-5 w-5 text-primary" />
        <h3 className="font-display font-bold text-xl">Create Proposal</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" placeholder="Proposal title" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select required>
            <SelectTrigger id="category">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="treasury">Treasury</SelectItem>
              <SelectItem value="gamification">Gamification</SelectItem>
              <SelectItem value="defi">DeFi</SelectItem>
              <SelectItem value="partnerships">Partnerships</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Describe your proposal in detail"
            rows={5}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="duration">Voting Duration</Label>
          <Select required>
            <SelectTrigger id="duration">
              <SelectValue placeholder="Select duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3">3 days</SelectItem>
              <SelectItem value="5">5 days</SelectItem>
              <SelectItem value="7">7 days</SelectItem>
              <SelectItem value="14">14 days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          type="submit"
          disabled={isCreating}
          className="w-full gap-2 bg-primary hover:bg-primary/90"
        >
          <PlusCircle className="h-4 w-4" />
          {isCreating ? "Creating..." : "Create Proposal"}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Requires 100 UPT to create a proposal
        </p>
      </form>
    </Card>
  );
}
