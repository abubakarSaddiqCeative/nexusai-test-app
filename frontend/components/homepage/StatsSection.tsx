import { Box, Typography } from "@mui/material"
import StarIcon from "@mui/icons-material/Star"

const stats = [
  { value: "525+", label: "AI Models" },
  { value: "82K", label: "Builders" },
  { value: "28", label: "AI Labs" },
  { value: "4.8", label: "Avg Rating", star: true },
]

export function StatsSection() {
  return (
    <Box
      sx={{
        backgroundColor: "#F5F0EB",
        py: 4,
        borderTop: "1px solid rgba(0,0,0,0.06)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <Box
        sx={{
          maxWidth: 700,
          mx: "auto",
          display: "flex",
          justifyContent: "center",
          gap: { xs: 4, md: 8 },
          flexWrap: "wrap",
        }}
      >
        {stats.map((stat) => (
          <Box key={stat.label} sx={{ textAlign: "center" }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.5 }}>
              <Typography
                sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, fontWeight: 800, color: "#1A1A1A" }}
              >
                {stat.value}
              </Typography>
              {stat.star && <StarIcon sx={{ color: "#F59E0B", fontSize: 28 }} />}
            </Box>
            <Typography sx={{ fontSize: "0.875rem", color: "#666", mt: 0.25 }}>{stat.label}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
