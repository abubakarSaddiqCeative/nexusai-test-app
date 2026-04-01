"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Box, Typography, Button } from "@mui/material"
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord"
import MicIcon from "@mui/icons-material/Mic"
import AttachFileIcon from "@mui/icons-material/AttachFile"
import ImageIcon from "@mui/icons-material/Image"
import SearchIcon from "@mui/icons-material/Search"

const quickActions = [
  { label: "Create image", emoji: "🎨" },
  { label: "Generate Audio", emoji: "🎵" },
  { label: "Create video", emoji: "🎬" },
  { label: "Create slides", emoji: "📊" },
  { label: "Create Infographs", emoji: "📈" },
  { label: "Create quiz", emoji: "❓" },
  { label: "Create Flashcards", emoji: "📋" },
  { label: "Create Mind map", emoji: "🧠" },
  { label: "Analyze Data", emoji: "🔍" },
  { label: "Write content", emoji: "✏️" },
  { label: "Code Generation", emoji: "💻" },
  { label: "Document Analysis", emoji: "📄" },
  { label: "Translate", emoji: "🌍" },
  { label: "Just Exploring", emoji: "🚀" },
]

export function HeroSection() {
  const router = useRouter()
  const [message, setMessage] = useState("")

  const handleGoToChat = () => {
    router.push(`/chat?message=${encodeURIComponent(message || "Hi! I'm exploring AI models.")}`)
  }

  const handleQuickAction = (label: string) => {
    router.push(`/chat?message=${encodeURIComponent(label)}`)
  }

  return (
    <Box
      sx={{
        backgroundColor: "#F5F0EB",
        pt: { xs: 6, md: 10 },
        pb: { xs: 4, md: 6 },
        px: { xs: 2, md: 4 },
        textAlign: "center",
      }}
    >
      {/* Badge */}
      <Box sx={{ mb: 3 }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            backgroundColor: "#fff",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: 20,
            px: 2,
            py: 0.75,
            fontSize: "0.8125rem",
            color: "#555",
          }}
        >
          <FiberManualRecordIcon sx={{ fontSize: 8, color: "#22C55E" }} />
          347 models live · Updated daily
        </Box>
      </Box>

      {/* Heading */}
      <Typography
        component="h1"
        sx={{
          fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4rem" },
          fontWeight: 800,
          lineHeight: 1.1,
          color: "#1A1A1A",
          mb: 0,
          letterSpacing: "-0.02em",
        }}
      >
        Find your perfect
      </Typography>
      <Typography
        component="span"
        sx={{
          display: "block",
          fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4rem" },
          fontWeight: 800,
          lineHeight: 1.1,
          color: "#4DA3FF",
          letterSpacing: "-0.02em",
        }}
      >
        AI model
      </Typography>
      <Typography
        component="h1"
        sx={{
          fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4rem" },
          fontWeight: 800,
          lineHeight: 1.1,
          color: "#1A1A1A",
          mt: 0,
          letterSpacing: "-0.02em",
        }}
      >
        with guided discovery
      </Typography>

      {/* Subtext */}
      <Typography
        sx={{ color: "#666", mt: 3, mb: 4, fontSize: "1rem", maxWidth: 480, mx: "auto" }}
      >
        You don&apos;t need to know anything about AI to get started. Just click the box below — we&apos;ll do the rest together. ✨
      </Typography>

      {/* Search Box */}
      <Box
        sx={{
          maxWidth: 640,
          mx: "auto",
          backgroundColor: "#fff",
          border: "1px solid rgba(0,0,0,0.12)",
          borderRadius: 30,
          display: "flex",
          alignItems: "center",
          px: 2.5,
          py: 1,
          gap: 1,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          mb: 3,
        }}
      >
        <Box
          component="input"
          placeholder="Click here and type anything — or just say hi! 👋"
          value={message}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMessage(e.target.value)}
          onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") handleGoToChat()
          }}
          sx={{
            flex: 1,
            border: "none",
            outline: "none",
            fontSize: "0.9375rem",
            color: "#1A1A1A",
            backgroundColor: "transparent",
            "::placeholder": { color: "#aaa" },
          }}
        />
        <MicIcon sx={{ color: "#999", fontSize: 20, cursor: "pointer" }} />
        <AttachFileIcon sx={{ color: "#999", fontSize: 20, cursor: "pointer" }} />
        <ImageIcon sx={{ color: "#999", fontSize: 20, cursor: "pointer" }} />
        <Button
          onClick={handleGoToChat}
          variant="contained"
          size="small"
          startIcon={<SearchIcon />}
          sx={{
            backgroundColor: "#4DA3FF",
            borderRadius: 20,
            px: 2,
            py: 0.75,
            fontSize: "0.875rem",
            fontWeight: 600,
            whiteSpace: "nowrap",
            "&:hover": { backgroundColor: "#2F86E6" },
          }}
        >
          Let&apos;s go
        </Button>
      </Box>

      {/* Quick action chips */}
      <Box
        sx={{
          maxWidth: 720,
          mx: "auto",
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          justifyContent: "center",
        }}
      >
        {quickActions.map((action) => (
          <Box
            key={action.label}
            onClick={() => handleQuickAction(action.label)}
            sx={{
              backgroundColor: "#fff",
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: 2,
              px: 2,
              py: 1,
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0.5,
              minWidth: 90,
              transition: "all 0.2s",
              "&:hover": { boxShadow: "0 2px 8px rgba(0,0,0,0.1)", transform: "translateY(-1px)" },
            }}
          >
            <Typography sx={{ fontSize: "1.25rem" }}>{action.emoji}</Typography>
            <Typography sx={{ fontSize: "0.75rem", color: "#1A1A1A", textAlign: "center", fontWeight: 500 }}>
              {action.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

