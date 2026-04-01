import { Box, Typography } from "@mui/material"
import { api } from "@/lib/api"
import type { ResearchArticle } from "@/types"

export default async function DiscoverPage() {
  const articles = await api.getResearch().catch(() => [] as ResearchArticle[])
  return (
    <Box sx={{ backgroundColor: "#F5F0EB", minHeight: "100vh", px: { xs: 2, md: 6 }, py: { xs: 4, md: 6 } }}>
      <Box sx={{ maxWidth: 800, mx: "auto" }}>
        <Typography sx={{ fontSize: "1.75rem", fontWeight: 800, color: "#1A1A1A", mb: 4 }}>
          AI Research Feed
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {articles.map((article) => (
            <Box
              key={article.id}
              sx={{
                backgroundColor: "#fff",
                borderRadius: 3,
                px: { xs: 2, sm: 3 },
                py: 2.5,
                border: "1px solid rgba(0,0,0,0.07)",
                display: "flex",
                gap: { xs: 2, sm: 3 },
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.08)" },
              }}
            >
              <Box sx={{ textAlign: "center", flexShrink: 0, width: { xs: 36, sm: 48 } }}>
                <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", letterSpacing: "0.08em" }}>
                  {article.month}
                </Typography>
                <Typography sx={{ fontSize: "1.75rem", fontWeight: 800, color: "#1A1A1A", lineHeight: 1 }}>
                  {article.day}
                </Typography>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontSize: "0.8rem", color: "#888", mb: 0.75 }}>{article.lab}</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#1A1A1A", mb: 1, lineHeight: 1.4 }}>
                  {article.title}
                </Typography>
                <Typography sx={{ fontSize: "0.875rem", color: "#555", lineHeight: 1.6 }}>
                  {article.summary}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
