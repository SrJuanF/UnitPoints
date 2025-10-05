"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ThumbsUp,
  ThumbsDown,
  Clock,
  CheckCircle,
  XCircle,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks";

interface Proposal {
  id: number;
  title: string;
  description: string;
  author: string;
  status: "active" | "passed" | "rejected";
  votesFor: number;
  votesAgainst: number;
  totalVotes: number;
  quorum: number;
  endTime: Date;
  category: string;
}

export function ProposalCard({ proposal }: { proposal: Proposal }) {
  const [hasVoted, setHasVoted] = useState(false);
  const [isVoting, setIsVoting] = useState(false);
  const { toast } = useToast();

  const votesForPercentage = (proposal.votesFor / proposal.totalVotes) * 100;
  const votesAgainstPercentage =
    (proposal.votesAgainst / proposal.totalVotes) * 100;
  const quorumPercentage = (proposal.totalVotes / proposal.quorum) * 100;

  const timeRemaining = Math.max(0, proposal.endTime.getTime() - Date.now());
  const daysRemaining = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
  const hoursRemaining = Math.floor(
    (timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );

  const handleVote = async (support: boolean) => {
    setIsVoting(true);
    // Simulate voting
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setHasVoted(true);
    setIsVoting(false);
    toast({
      title: "Vote Submitted!",
      description: `You voted ${support ? "FOR" : "AGAINST"} this proposal.`,
    });
  };

  const getStatusBadge = () => {
    switch (proposal.status) {
      case "active":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Clock className="h-3 w-3" />
            Active
          </span>
        );
      case "passed":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
            <CheckCircle className="h-3 w-3" />
            Passed
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-sm font-medium">
            <XCircle className="h-3 w-3" />
            Rejected
          </span>
        );
    }
  };

  const getCategoryColor = () => {
    switch (proposal.category) {
      case "Treasury":
        return "bg-primary/10 text-primary";
      case "Gamification":
        return "bg-secondary/10 text-secondary";
      case "DeFi":
        return "bg-accent/10 text-accent";
      case "Partnerships":
        return "bg-purple-500/10 text-purple-500";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor()}`}
              >
                {proposal.category}
              </span>
              {getStatusBadge()}
            </div>
            <h3 className="font-display font-bold text-xl mb-2">
              {proposal.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {proposal.description}
            </p>
          </div>
        </div>

        {/* Author & Time */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Proposed by {proposal.author}</span>
          {proposal.status === "active" && (
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {daysRemaining}d {hoursRemaining}h remaining
            </span>
          )}
        </div>

        {/* Voting Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Voting Progress</span>
            <span className="text-muted-foreground">
              {proposal.totalVotes.toLocaleString()} /{" "}
              {proposal.quorum.toLocaleString()} votes
            </span>
          </div>

          {/* For/Against Bars */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <ThumbsUp className="h-4 w-4 text-accent" />
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium">For</span>
                  <span className="text-muted-foreground">
                    {proposal.votesFor.toLocaleString()} (
                    {votesForPercentage.toFixed(1)}%)
                  </span>
                </div>
                <Progress
                  value={votesForPercentage}
                  className="h-2 bg-muted [&>div]:bg-accent"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThumbsDown className="h-4 w-4 text-destructive" />
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium">Against</span>
                  <span className="text-muted-foreground">
                    {proposal.votesAgainst.toLocaleString()} (
                    {votesAgainstPercentage.toFixed(1)}%)
                  </span>
                </div>
                <Progress
                  value={votesAgainstPercentage}
                  className="h-2 bg-muted [&>div]:bg-destructive"
                />
              </div>
            </div>
          </div>

          {/* Quorum Progress */}
          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="flex items-center gap-1 font-medium">
                <Users className="h-3 w-3" />
                Quorum Progress
              </span>
              <span className="text-muted-foreground">
                {quorumPercentage.toFixed(1)}%
              </span>
            </div>
            <Progress value={quorumPercentage} className="h-2" />
          </div>
        </div>

        {/* Voting Buttons */}
        {proposal.status === "active" && (
          <div className="flex gap-3 pt-2">
            {hasVoted ? (
              <div className="w-full text-center py-2 px-4 rounded-lg bg-primary/10 text-primary font-medium">
                Vote Submitted
              </div>
            ) : (
              <>
                <Button
                  onClick={() => handleVote(true)}
                  disabled={isVoting}
                  className="flex-1 gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <ThumbsUp className="h-4 w-4" />
                  Vote For
                </Button>
                <Button
                  onClick={() => handleVote(false)}
                  disabled={isVoting}
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent"
                >
                  <ThumbsDown className="h-4 w-4" />
                  Vote Against
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
