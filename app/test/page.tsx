import { TestHeader } from "@/components/test/test-header"
import { PrivyTest } from "@/components/test/privy-test"
import { WriteContracts } from "@/components/test/write-contracts"
import { ReadContracts } from "@/components/test/read-contracts"



export default function TestPage() {
  return (
    <main className="min-h-screen bg-background">
      <TestHeader />
      <PrivyTest />
      <WriteContracts />
      <ReadContracts />
    </main>
  )
}
