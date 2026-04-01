import { Box, Typography, Button } from "@mui/material"
import type { UseCase } from "@/types"

interface UseCasesSectionProps {
  useCases: UseCase[]
}

export function UseCasesSection({ useCases }: UseCasesSectionProps) {
  return (
    <Box sx={{ backgroundColor: "#fff", py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A1A1A", mb: 4 }}>
          Quick-Start by Use Case
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(5, 1fr)" },
            gap: 2,
          }}
        >
          {useCases.map((uc) => (
            <Box
              key={uc.id}
              sx={{
                backgroundColor: "#F5F0EB",
                borderRadius: 3,
                p: 2.5,
                border: "1px solid rgba(0,0,0,0.06)",
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transform: "translateY(-2px)" },
              }}
            >
              <Typography sx={{ fontSize: "1.5rem", mb: 1.5 }}>{uc.emoji}</Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem", color: "#1A1A1A", mb: 0.75 }}>
                {uc.title}
              </Typography>
              <Typography sx={{ fontSize: "0.8rem", color: "#888", mb: 1.5, lineHeight: 1.4 }}>
                {uc.models.slice(0, 3).join(", ")}
              </Typography>
              <Button
                component="a"
                href="/marketplace"
                sx={{ color: "#4DA3FF", fontWeight: 700, fontSize: "0.8rem", p: 0 }}
              >
                {uc.cta}
              </Button>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

