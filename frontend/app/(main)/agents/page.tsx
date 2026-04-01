import { AgentsPageClient } from "@/components/agents/AgentsPageClient"
import { api } from "@/lib/api"

export default async function AgentsPage() {
  const agents = await api.getAgents().catch(() => [])
  return <AgentsPageClient agents={agents} />
}
