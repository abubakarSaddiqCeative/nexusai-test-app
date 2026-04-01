import { Box, Typography } from "@mui/material"
import type { Feature } from "@/types"

interface FeaturesSectionProps {
  features: Feature[]
}

export function FeaturesSection({ features }: FeaturesSectionProps) {
  return (
    <Box sx={{ backgroundColor: "#F5F0EB", py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A1A1A", mb: 4 }}>
          Built for every builder
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(6, 1fr)" },
            gap: 2.5,
          }}
        >
          {features.map((feature) => (
            <Box
              key={feature.id}
              sx={{
                backgroundColor: "#fff",
                borderRadius: 3,
                p: 2.5,
                border: "1px solid rgba(0,0,0,0.06)",
                transition: "all 0.2s",
                "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.08)", transform: "translateY(-2px)" },
              }}
            >
              <Typography sx={{ fontSize: "1.5rem", mb: 1.5 }}>{feature.emoji}</Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem", color: "#1A1A1A", mb: 1 }}>
                {feature.title}
              </Typography>
              <Typography sx={{ fontSize: "0.8125rem", color: "#666", lineHeight: 1.5 }}>
                {feature.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
