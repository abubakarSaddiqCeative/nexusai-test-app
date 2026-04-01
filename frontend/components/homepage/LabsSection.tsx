import { Box, Typography, Button } from "@mui/material"
import type { AILab } from "@/types"

interface LabsSectionProps {
  labs: AILab[]
}

export function LabsSection({ labs }: LabsSectionProps) {
  return (
    <Box sx={{ backgroundColor: "#fff", py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
          <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A1A1A" }}>
            Browse by AI Lab
          </Typography>
          <Button component="a" href="/marketplace" sx={{ color: "#4DA3FF", fontWeight: 600 }}>
            See all labs →
          </Button>
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(4, 1fr)",
              lg: "repeat(6, 1fr)",
            },
            gap: 2,
          }}
        >
          {labs.map((lab) => (
            <Box
              key={lab.id}
              component="a"
              href={`/marketplace?lab=${lab.id}`}
              sx={{
                backgroundColor: "#F5F0EB",
                borderRadius: 3,
                p: 2,
                textDecoration: "none",
                textAlign: "center",
                border: "1px solid rgba(0,0,0,0.06)",
                transition: "all 0.2s",
                "&:hover": { backgroundColor: "#EDE8E2", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", transform: "translateY(-2px)" },
              }}
            >
              <Typography sx={{ fontSize: "1.75rem", mb: 1 }}>{lab.emoji ?? "🔬"}</Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#1A1A1A", mb: 0.5 }}>
                {lab.name}
              </Typography>
              {lab.featuredModels && (
                <Typography sx={{ fontSize: "0.75rem", color: "#888" }}>
                  {lab.featuredModels.slice(0, 2).join(", ")}
                </Typography>
              )}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

