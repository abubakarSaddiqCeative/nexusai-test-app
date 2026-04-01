"use client"

import { Box, Typography, Chip, Button } from "@mui/material"
import type { AIModel } from "@/types"

interface FeaturedModelsProps {
  models: AIModel[]
}

function SpeedBadge({ speed }: { speed?: string }) {
  if (!speed) return null
  const config = {
    Fastest: { color: "#F59E0B", label: "⚡ Fastest" },
    Fast: { color: "#22C55E", label: "🟢 Fast" },
    Moderate: { color: "#F97316", label: "🟠 Moderate" },
  }[speed] ?? { color: "#999", label: speed }
  return (
    <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: config.color }}>
      {config.label}
    </Typography>
  )
}

function ModelCard({ model }: { model: AIModel }) {
  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        borderRadius: 3,
        border: "1px solid rgba(0,0,0,0.07)",
        p: 2.5,
        cursor: "pointer",
        transition: "all 0.2s",
        "&:hover": { boxShadow: "0 4px 16px rgba(0,0,0,0.1)", transform: "translateY(-2px)" },
      }}
    >
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box sx={{ fontSize: "2rem", lineHeight: 1 }}>{model.emoji ?? "🤖"}</Box>
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#1A1A1A" }}>
              {model.name}
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "#888" }}>{model.provider}</Typography>
          </Box>
        </Box>
        {model.badge && (
          <Chip
            label={model.badge}
            size="small"
            sx={{
              backgroundColor:
                model.badge === "Hot" ? "#FF4500" : model.badge === "New" ? "#2E7D32" : "#1565C0",
              color: "#fff",
              fontWeight: 700,
              fontSize: "0.7rem",
              height: 22,
            }}
          />
        )}
      </Box>

      {/* Description */}
      <Typography sx={{ fontSize: "0.875rem", color: "#444", mb: 1.5, lineHeight: 1.5 }}>
        {model.description}
      </Typography>

      {/* Tags */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 2 }}>
        {model.tags.slice(0, 3).map((tag) => (
          <Chip
            key={tag}
            label={tag}
            size="small"
            sx={{
              backgroundColor: "#F5F0EB",
              color: "#444",
              fontSize: "0.75rem",
              height: 24,
              border: "1px solid rgba(0,0,0,0.06)",
            }}
          />
        ))}
      </Box>

      {/* Footer */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Typography sx={{ fontSize: "0.875rem", color: "#F59E0B", fontWeight: 700 }}>
            {"★".repeat(Math.round(model.rating))}
          </Typography>
          <Typography sx={{ fontSize: "0.8rem", color: "#888" }}>
            {model.rating} ({model.reviewCount.toLocaleString()})
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {model.pricing.startingAt != null && (
            <Typography sx={{ fontSize: "0.8rem", color: "#888" }}>
              ${model.pricing.startingAt}/{model.pricing.unit?.replace("per ", "") ?? "mo"}
            </Typography>
          )}
          <Button
            size="small"
            sx={{ color: "#4DA3FF", fontWeight: 600, fontSize: "0.8rem", p: 0, minWidth: 0 }}
            href="/marketplace"
          >
            How to Use →
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

export function FeaturedModels({ models }: FeaturedModelsProps) {
  return (
    <Box sx={{ backgroundColor: "#fff", py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        {/* Section header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
          <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A1A1A" }}>
            Featured Models
          </Typography>
          <Button
            component="a"
            href="/marketplace"
            sx={{ color: "#4DA3FF", fontWeight: 600, fontSize: "0.9rem" }}
          >
            Browse all 525 →
          </Button>
        </Box>

        {/* Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(5, 1fr)",
            },
            gap: 2.5,
          }}
        >
          {models.slice(0, 10).map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </Box>
      </Box>
    </Box>
  )
}

