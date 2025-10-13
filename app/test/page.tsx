import {PrivyTest} from "@/components/test/privy-test"
import { TestHeader } from "@/components/test/test-header"
import { ReadContracts } from "@/components/test/read-contracts"
import { WriteContracts } from "@/components/test/write-contracts"

export default function TestPage() {
  // Minimal placeholder UI to avoid build errors while test cards are commented out
  return (
    <main className="min-h-screen bg-background">
      <TestHeader />
      <PrivyTest />
      <WriteContracts />
      <ReadContracts />
    </main>
  )
}
