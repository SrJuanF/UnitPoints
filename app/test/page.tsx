import { Navbar } from "@/components/navbar"
/*import { TestHeader } from "@/components/test/test-header"
import { NetworkInfoCard } from "@/components/test/network-info-card"
import { ContractInfoCard } from "@/components/test/contract-info-card"
import { WriteContractCard } from "@/components/test/write-contract-card"
import { ReadContractCard } from "@/components/test/read-contract-card"
import { TransactionHistoryCard } from "@/components/test/transaction-history-card"*/

export default function TestPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
    
    </main>
  )
  /*
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="container px-4 py-24 mx-auto max-w-6xl">
        <TestHeader />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <NetworkInfoCard />
          <ContractInfoCard />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <WriteContractCard />
          <ReadContractCard />
        </div>
        <div className="mt-6">
          <TransactionHistoryCard />
        </div>
      </div>
    </main>
    
  )*/
}
