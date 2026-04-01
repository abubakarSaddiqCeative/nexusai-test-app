import { Box, Typography, Button } from "@mui/material"
import CheckIcon from "@mui/icons-material/Check"
import CloseIcon from "@mui/icons-material/Close"
import type { ComparisonRow } from "@/types"

interface ComparisonSectionProps {
  rows: ComparisonRow[]
}

function SpeedLabel({ type }: { type: string }) {
  const config: Record<string, { color: string; label: string }> = {
    fastest: { color: "#F59E0B", label: "⚡ Fastest" },
    fast: { color: "#22C55E", label: "● Fast" },
    moderate: { color: "#F97316", label: "● Moderate" },
  }
  const c = config[type] ?? { color: "#999", label: type }
  return (
    <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: c.color, whiteSpace: "nowrap" }}>
      {c.label}
    </Typography>
  )
}

export function ComparisonSection({ rows }: ComparisonSectionProps) {
  return (
    <Box sx={{ backgroundColor: "#F5F0EB", py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2, flexWrap: "wrap", gap: 1 }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: { xs: "1.25rem", md: "1.5rem" }, fontWeight: 700, color: "#1A1A1A" }}>
              Flagship Model Comparison
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: "#666", mt: 0.5 }}>
              Side-by-side view of the leading models across all major labs. Input/Output prices per 1M tokens.
            </Typography>
          </Box>
          <Button component="a" href="/marketplace" sx={{ color: "#4DA3FF", fontWeight: 600, flexShrink: 0 }}>
            Compare all →
          </Button>
        </Box>

        {/* Table */}
        <Box
          sx={{
            backgroundColor: "#fff",
            borderRadius: 3,
            border: "1px solid rgba(0,0,0,0.08)",
            overflow: "hidden",
            overflowX: "auto",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 2fr",
              px: 3,
              py: 1.5,
              backgroundColor: "#fafafa",
              borderBottom: "1px solid rgba(0,0,0,0.08)",
              minWidth: 900,
            }}
          >
            {["MODEL", "LAB", "CONTEXT", "INPUT $/1M", "OUTPUT $/1M", "MULTIMODAL", "BEST FOR"].map((h) => (
              <Typography key={h} sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#888", letterSpacing: "0.05em" }}>
                {h}
              </Typography>
            ))}
          </Box>

          {/* Rows */}
          {rows.map((row, i) => (
            <Box
              key={row.id}
              sx={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 2fr",
                px: 3,
                py: 2,
                borderBottom: i < rows.length - 1 ? "1px solid rgba(0,0,0,0.05)" : "none",
                minWidth: 900,
                "&:hover": { backgroundColor: "#fafafa" },
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Typography sx={{ fontSize: "1.25rem" }}>{row.emoji ?? "🤖"}</Typography>
                <Typography sx={{ fontWeight: 600, fontSize: "0.9rem", color: "#1A1A1A" }}>
                  {row.modelName}
                </Typography>
              </Box>
              <Typography sx={{ fontSize: "0.875rem", color: "#888" }}>{row.provider}</Typography>
              <Typography sx={{ fontSize: "0.875rem", color: "#4DA3FF", fontWeight: 500 }}>
                {row.contextWindow}
              </Typography>
              <Typography sx={{ fontSize: "0.875rem", color: "#4DA3FF", fontWeight: 500 }}>
                {row.inputPrice}
              </Typography>
              <Typography sx={{ fontSize: "0.875rem", color: "#4DA3FF", fontWeight: 500 }}>
                {row.outputPrice}
              </Typography>
              <Box>
                {row.multimodal ? (
                  <CheckIcon sx={{ color: "#22C55E", fontSize: 20 }} />
                ) : (
                  <CloseIcon sx={{ color: "#EF4444", fontSize: 20 }} />
                )}
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <SpeedLabel type={row.speedType} />
                <Typography sx={{ fontSize: "0.8rem", color: "#555" }}>{row.bestFor}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Typography sx={{ fontSize: "0.75rem", color: "#aaa", mt: 1.5 }}>
          * Prices shown are approximate. Free self-hosted models exclude infrastructure costs. Beta pricing may change.
        </Typography>
      </Box>
    </Box>
  )
}

