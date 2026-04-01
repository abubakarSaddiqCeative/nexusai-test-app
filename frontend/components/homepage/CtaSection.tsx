"use client"

import { useState } from "react"
import { Box, Typography, Button, TextField } from "@mui/material"

export function CtaSection() {
  const [email, setEmail] = useState("")
  return (
    <Box
      sx={{
        backgroundColor: "#1A1A1A",
        py: { xs: 8, md: 10 },
        px: { xs: 2, md: 6 },
        textAlign: "center",
      }}
    >
      <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#4DA3FF", letterSpacing: "0.1em", mb: 2 }}>
        STAY AHEAD OF THE CURVE
      </Typography>
      <Typography
        sx={{ fontSize: { xs: "1.75rem", md: "2.5rem" }, fontWeight: 800, color: "#fff", lineHeight: 1.2, mb: 2 }}
      >
        New models drop every week.
        <br />
        Don&apos;t miss a release.
      </Typography>
      <Typography sx={{ color: "#aaa", mb: 4, fontSize: "0.9375rem", maxWidth: 500, mx: "auto" }}>
        Get a curated weekly digest: new model releases, benchmark comparisons, pricing changes, and prompt engineering tips — straight to your inbox.
      </Typography>
      <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", maxWidth: 440, mx: "auto", flexWrap: "wrap" }}>
        <TextField
          placeholder="your@email.com"
          variant="outlined"
          size="small"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{
            flex: 1,
            minWidth: 220,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "rgba(255,255,255,0.08)",
              borderRadius: 20,
              "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
              "& input": { color: "#fff", fontSize: "0.9rem" },
            },
          }}
        />
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#4DA3FF",
            borderRadius: 20,
            px: 3,
            fontWeight: 700,
            "&:hover": { backgroundColor: "#2F86E6" },
          }}
        >
          Subscribe free →
        </Button>
      </Box>
      <Typography sx={{ color: "#666", fontSize: "0.8rem", mt: 2 }}>
        No spam. Unsubscribe any time. Trusted by 82K+ builders.
      </Typography>
    </Box>
  )
}

