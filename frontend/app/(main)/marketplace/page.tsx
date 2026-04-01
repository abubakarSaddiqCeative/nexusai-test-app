import { MarketplacePage } from "@/components/marketplace/MarketplacePage"
import { api } from "@/lib/api"

export default async function Marketplace() {
  const [models, labs] = await Promise.all([
    api.getModels().catch(() => []),
    api.getLabs().catch(() => []),
  ])
  return <MarketplacePage models={models} labs={labs} />
}
