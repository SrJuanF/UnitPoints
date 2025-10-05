import { Navbar } from "@/components/navbar";
import { DAOHeader } from "@/components/dao/dao-header";
import { CreateProposalCard } from "@/components/dao/create-proposal-card";
import { ProposalsList } from "@/components/dao/proposals-list";
import { DAOStats } from "@/components/dao/dao-stats";

export default function DAOPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      <div className="container px-4 py-20 mx-auto animate-fade-in">
        <div className="animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
          <DAOHeader />
        </div>
        <div className="animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
          <DAOStats />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <div
            className="lg:col-span-2 animate-slide-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <ProposalsList />
          </div>
          <div
            className="animate-slide-in-right"
            style={{ animationDelay: "0.4s" }}
          >
            <CreateProposalCard />
          </div>
        </div>
      </div>
    </main>
  );
}
