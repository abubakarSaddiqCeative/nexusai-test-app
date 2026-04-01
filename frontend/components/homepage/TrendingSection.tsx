import { Box, Typography, Chip, Button } from "@mui/material"
import type { ResearchArticle } from "@/types"

interface TrendingSectionProps {
  articles: ResearchArticle[]
}

export function TrendingSection({ articles }: TrendingSectionProps) {
  return (
    <Box sx={{ backgroundColor: "#fff", py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
          <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A1A1A" }}>
            🔥 Trending This Week
          </Typography>
          <Button component="a" href="/discover" sx={{ color: "#4DA3FF", fontWeight: 600 }}>
            View research feed →
          </Button>
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(5, 1fr)" },
            gap: 2.5,
          }}
        >
          {articles.slice(0, 5).map((article) => (
            <Box
              key={article.id}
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
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 1.5 }}>
                {article.tags.slice(0, 2).map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{
                      backgroundColor: article.tagColor ?? "#1565C0",
                      color: "#fff",
                      fontSize: "0.7rem",
                      height: 20,
                      fontWeight: 600,
                    }}
                  />
                ))}
                <Typography sx={{ fontSize: "0.75rem", color: "#888", alignSelf: "center" }}>
                  {article.lab}
                </Typography>
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem", color: "#1A1A1A", lineHeight: 1.4, mb: 1 }}>
                {article.title}
              </Typography>
              <Typography sx={{ fontSize: "0.8125rem", color: "#666", lineHeight: 1.5 }}>
                {article.summary.slice(0, 100)}...
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

