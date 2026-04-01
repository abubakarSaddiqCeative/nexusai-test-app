import { Box, Typography, Link, Divider } from "@mui/material"

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{ backgroundColor: "#1A1A1A", color: "#fff", py: 4, px: { xs: 2, md: 6 } }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
          gap: 2,
        }}
      >
        <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>NexusAI Model Marketplace</Typography>
        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          {["Models", "Research", "API", "Privacy", "Terms"].map((item) => (
            <Link key={item} href="#" underline="none" sx={{ color: "#999", fontSize: "0.875rem", "&:hover": { color: "#fff" } }}>
              {item}
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
