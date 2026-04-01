import { HeroSection } from "@/components/homepage/HeroSection"
import { StatsSection } from "@/components/homepage/StatsSection"
import { FeaturedModels } from "@/components/homepage/FeaturedModels"
import { FeaturesSection } from "@/components/homepage/FeaturesSection"
import { LabsSection } from "@/components/homepage/LabsSection"
import { ComparisonSection } from "@/components/homepage/ComparisonSection"
import { TrendingSection } from "@/components/homepage/TrendingSection"
import { BudgetSection } from "@/components/homepage/BudgetSection"
import { UseCasesSection } from "@/components/homepage/UseCasesSection"
import { CtaSection } from "@/components/homepage/CtaSection"
import { api } from "@/lib/api"

export default async function HomePage() {
  const [featuredModels, features, labs, comparison, research, budget, useCases] =
    await Promise.all([
      api.getFeaturedModels().catch(() => []),
      api.getFeatures().catch(() => []),
      api.getLabs().catch(() => []),
      api.getComparison().catch(() => []),
      api.getResearch().catch(() => []),
      api.getBudget().catch(() => []),
      api.getUseCases().catch(() => []),
    ])

  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedModels models={featuredModels} />
      <FeaturesSection features={features} />
      <LabsSection labs={labs} />
      <ComparisonSection rows={comparison} />
      <TrendingSection articles={research} />
      <BudgetSection tiers={budget} />
      <UseCasesSection useCases={useCases} />
      <CtaSection />
    </>
  )
}
