import { api } from "@/lib/api"
import type { AIModel } from "@/types"
import { ChatPageClient } from "@/components/chat/ChatPageClient"

export default async function ChatPage() {
  const models = await api.getModels().catch(() => [] as AIModel[])
  return <ChatPageClient models={models} />
}
