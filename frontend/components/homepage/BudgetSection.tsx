import { Box, Typography, Button } from "@mui/material"
import type { BudgetTier } from "@/types"

interface BudgetSectionProps {
  tiers: BudgetTier[]
}

export function BudgetSection({ tiers }: BudgetSectionProps) {
  return (
    <Box sx={{ backgroundColor: "#F5F0EB", py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A1A1A", mb: 4 }}>
          Find Models by Budget
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
            gap: 2.5,
          }}
        >
          {tiers.map((tier) => (
            <Box
              key={tier.id}
              sx={{
                backgroundColor: tier.bgColor,
                borderRadius: 3,
                p: 3,
                border: `1px solid ${tier.color}22`,
                transition: "all 0.2s",
                "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transform: "translateY(-2px)" },
              }}
            >
              <Typography sx={{ fontSize: "2rem", mb: 1.5 }}>{tier.emoji}</Typography>
              <Typography sx={{ fontWeight: 800, fontSize: "1rem", color: tier.color, mb: 1 }}>
                {tier.label}
              </Typography>
              <Typography sx={{ fontSize: "0.8125rem", color: "#555", mb: 1.5, lineHeight: 1.5 }}>
                {tier.models.slice(0, 3).join(", ")} — {tier.description}
              </Typography>
              <Button
                component="a"
                href="/marketplace"
                sx={{ color: tier.color, fontWeight: 700, fontSize: "0.875rem", p: 0 }}
              >
                {tier.cta}
              </Button>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
