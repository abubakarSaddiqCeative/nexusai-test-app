"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import {
  Box,
  Typography,
  IconButton,
  Avatar,
  Chip,
  Button,
  Drawer,
  useMediaQuery,
  useTheme,
} from "@mui/material"
import SendIcon from "@mui/icons-material/Send"
import MicIcon from "@mui/icons-material/Mic"
import AttachFileIcon from "@mui/icons-material/AttachFile"
import ImageIcon from "@mui/icons-material/Image"
import SearchIcon from "@mui/icons-material/Search"
import MenuIcon from "@mui/icons-material/Menu"
import type { AIModel } from "@/types"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  models?: AIModel[]
  timestamp: Date
}

interface ChatPageClientProps {
  models: AIModel[]
}

const actionTiles = [
  { emoji: "📝", title: "Write content", subtitle: "Emails, posts, stories" },
  { emoji: "🎨", title: "Create images", subtitle: "Art, photos, designs" },
  { emoji: "🔧", title: "Build something", subtitle: "Apps, tools, websites" },
  { emoji: "⚡", title: "Automate work", subtitle: "Save hours every week" },
  { emoji: "📊", title: "Analyse data", subtitle: "PDFs, sheets, reports" },
  { emoji: "🔍", title: "Just exploring", subtitle: "Show me what's possible" },
]

const quickTabs = [
  "Use cases",
  "Monitor the situation",
  "Create a prototype",
  "Build a business plan",
  "Create content",
  "Analyze & research",
  "Learn something",
]

const suggestions = [
  "Help me find the best AI model for my project",
  "Generate realistic images for my marketing campaign",
  "Create AI agents for workflow automation",
  "I want to build an AI chatbot for my website",
  "Analyse documents and extract key information",
  "Add voice and speech recognition to my app",
]

const navToolLinks = [
  { icon: "🛒", label: "Browse Marketplace", href: "/marketplace" },
  { icon: "🤖", label: "Build an Agent", href: "/agents" },
  { icon: "📘", label: "How to use Guide", href: "/" },
  { icon: "✏️", label: "Prompt Engineering", href: "/" },
  { icon: "💰", label: "View Pricing", href: "/" },
  { icon: "📊", label: "AI Models Analysis", href: "/discover" },
]

const createLinks = [
  { icon: "🎨", label: "Image Generator" },
  { icon: "🤖", label: "Agent Builder" },
  { icon: "📄", label: "Document AI" },
]

const barHeights = [30, 45, 60, 40, 70, 55, 80, 50, 65, 75, 85, 60, 70, 90, 65]

function generateResponse(input: string, models: AIModel[]): { content: string; models?: AIModel[] } {
  const q = input.toLowerCase()

  if (q.match(/\b(code|coding|program|developer|github|debug|script|python|javascript)\b/)) {
    const matched = models.filter((m) =>
      m.useCases.some((u) => u.toLowerCase().includes("code")) ||
      m.tags.some((t) => t.toLowerCase().includes("code"))
    ).slice(0, 3)
    return { content: "For coding tasks, here are the top models I'd recommend. These excel at writing, debugging, and explaining code across all major languages:", models: matched }
  }

  if (q.match(/\b(image|vision|visual|picture|photo|art|generate image|dall)\b/)) {
    const matched = models.filter((m) =>
      m.multimodal || m.category === "Image Generation" ||
      m.tags.some((t) => t.toLowerCase().includes("image") || t.toLowerCase().includes("vision"))
    ).slice(0, 3)
    return { content: "For image-related tasks — whether generation or visual understanding — here are the best options:", models: matched }
  }

  if (q.match(/\b(fast|quick|speed|latency|real-time|realtime|instant)\b/)) {
    const matched = models.filter((m) => m.speed === "Fastest" || m.speed === "Fast").slice(0, 3)
    return { content: "Need speed? These models offer the lowest latency — ideal for real-time apps and interactive experiences:", models: matched }
  }

  if (q.match(/\b(free|cheap|budget|affordable|low cost|open.source)\b/)) {
    const matched = models.filter((m) => m.pricing.type === "Free" || m.pricing.type === "Freemium").slice(0, 3)
    return { content: "Looking for budget-friendly options? These models offer free or freemium access:", models: matched }
  }

  if (q.match(/\b(document|pdf|analysis|analyze|summarize|rag|context|long)\b/)) {
    const matched = models
      .filter((m) => (m.contextWindow ?? 0) > 100000)
      .sort((a, b) => (b.contextWindow ?? 0) - (a.contextWindow ?? 0))
      .slice(0, 3)
    return { content: "For document analysis and long-context tasks, you'll want models with large context windows:", models: matched }
  }

  if (q.match(/\b(multimodal|audio|video|voice|multi-modal)\b/)) {
    const matched = models.filter((m) => m.multimodal).slice(0, 3)
    return { content: "These multimodal models can handle text, images, and more in a single conversation:", models: matched }
  }

  if (q.match(/\b(best|top|recommend|suggest|popular|favourite)\b/)) {
    const matched = models.filter((m) => m.featured || m.badge === "Hot").slice(0, 4)
    return { content: "Here are our most popular and highly-rated models right now — trusted by thousands of builders:", models: matched }
  }

  if (q.match(/\b(compare|vs|versus|difference|better)\b/)) {
    const matched = models
      .filter((m) => q.includes(m.name.toLowerCase()) || q.includes(m.provider.toLowerCase()))
      .slice(0, 2)
    if (matched.length >= 1) {
      return { content: "Here's a side-by-side look at the models you mentioned. Check the Marketplace for full benchmarks:", models: matched }
    }
    return { content: "To compare models effectively, head over to the Marketplace where you can filter by category, price, and speed side by side." }
  }

  if (q.match(/\b(agent|autonomous|workflow|pipeline|automate)\b/)) {
    const matched = models.filter((m) =>
      m.tags.some((t) => t.toLowerCase().includes("agent") || t.toLowerCase().includes("tool"))
    ).slice(0, 3)
    return { content: "Building AI agents? These models support tool use, function calling, and multi-step reasoning:", models: matched.length ? matched : models.filter((m) => m.category === "Language Model").slice(0, 3) }
  }

  return {
    content: "Great question! NexusAI gives you access to 525+ AI models from top labs. Here are some popular picks to get you started:",
    models: models.filter((m) => m.featured).slice(0, 3),
  }
}

function ChatModelCard({ model }: { model: AIModel }) {
  return (
    <Box
      component="a"
      href="/marketplace"
      sx={{
        display: "block",
        backgroundColor: "#F8F7F5",
        borderRadius: 2,
        p: 1.5,
        border: "1px solid rgba(0,0,0,0.07)",
        textDecoration: "none",
        transition: "all 0.15s",
        "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transform: "translateY(-1px)" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
        <Typography sx={{ fontSize: "1.25rem" }}>{model.emoji ?? "🤖"}</Typography>
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#1A1A1A", lineHeight: 1.2 }}>{model.name}</Typography>
          <Typography sx={{ fontSize: "0.75rem", color: "#888" }}>{model.provider}</Typography>
        </Box>
        {model.badge && (
          <Chip
            label={model.badge}
            size="small"
            sx={{
              ml: "auto", height: 20, fontSize: "0.65rem", fontWeight: 700,
              backgroundColor: model.badge === "Hot" ? "#FF4500" : model.badge === "New" ? "#2E7D32" : "#1565C0",
              color: "#fff",
            }}
          />
        )}
      </Box>
      <Typography sx={{ fontSize: "0.8rem", color: "#555", lineHeight: 1.4, mb: 0.75 }}>
        {model.description.slice(0, 80)}…
      </Typography>
      <Typography sx={{ fontSize: "0.75rem", color: "#4DA3FF", fontWeight: 600 }}>
        {model.pricing.type === "Free" ? "Free" : model.pricing.startingAt ? `From $${model.pricing.startingAt}${model.pricing.unit ?? ""}` : model.pricing.type}
      </Typography>
    </Box>
  )
}

function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user"
  return (
    <Box sx={{ display: "flex", flexDirection: isUser ? "row-reverse" : "row", gap: 1.5, alignItems: "flex-start" }}>
      <Avatar sx={{ width: 32, height: 32, flexShrink: 0, backgroundColor: isUser ? "#4DA3FF" : "#1A1A1A", fontSize: "0.75rem", fontWeight: 700 }}>
        {isUser ? "U" : "N"}
      </Avatar>
      <Box sx={{ maxWidth: "75%", display: "flex", flexDirection: "column", gap: 1 }}>
        <Box
          sx={{
            backgroundColor: isUser ? "#4DA3FF" : "#fff",
            color: isUser ? "#fff" : "#1A1A1A",
            borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
            px: 2, py: 1.25,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            fontSize: "0.9rem",
            lineHeight: 1.6,
          }}
        >
          {message.content}
        </Box>
        {message.models && message.models.length > 0 && (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 1 }}>
            {message.models.map((m) => <ChatModelCard key={m.id} model={m} />)}
          </Box>
        )}
      </Box>
    </Box>
  )
}

export function ChatPageClient({ models }: ChatPageClientProps) {
  const theme = useTheme()
  const isSmall = useMediaQuery(theme.breakpoints.down("md"))
  const isLarge = useMediaQuery(theme.breakpoints.up("lg"))

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [activeModel, setActiveModel] = useState<AIModel>(() => models.find((m) => m.featured) ?? models[0])
  const [activeTab, setActiveTab] = useState("Use cases")
  const [modelSearch, setModelSearch] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = useCallback((text: string) => {
    const q = text.trim()
    if (!q || loading) return
    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content: q, timestamp: new Date() }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setLoading(true)
    setTimeout(() => {
      const { content, models: suggestedModels } = generateResponse(q, models)
      const assistantMsg: Message = { id: `a-${Date.now()}`, role: "assistant", content, models: suggestedModels, timestamp: new Date() }
      setMessages((prev) => [...prev, assistantMsg])
      setLoading(false)
    }, 800)
  }, [loading, models])

  const filteredModels = models
    .filter((m) =>
      m.name.toLowerCase().includes(modelSearch.toLowerCase()) ||
      m.provider.toLowerCase().includes(modelSearch.toLowerCase())
    )
    .slice(0, 40)

  // ── LEFT SIDEBAR ─────────────────────────────────────────
  const leftSidebar = (
    <Box
      sx={{
        width: 220,
        flexShrink: 0,
        backgroundColor: "#fff",
        borderRight: "1px solid rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box sx={{ px: 2, pt: 2, pb: 1.25 }}>
        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em", mb: 1.25 }}>
          MODELS
        </Typography>
        {/* Search */}
        <Box
          sx={{
            display: "flex", alignItems: "center", gap: 0.75,
            backgroundColor: "#F5F4F2", borderRadius: 1.5,
            px: 1.25, py: 0.75, border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <SearchIcon sx={{ fontSize: 15, color: "#bbb" }} />
          <Box
            component="input"
            placeholder="Search 525 models..."
            value={modelSearch}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setModelSearch(e.target.value)}
            sx={{
              flex: 1, border: "none", outline: "none",
              fontSize: "0.8rem", color: "#1A1A1A", backgroundColor: "transparent",
              "::placeholder": { color: "#bbb" },
            }}
          />
        </Box>
      </Box>

      {/* Model list */}
      <Box sx={{ flex: 1, overflowY: "auto", px: 1, pb: 2 }}>
        {filteredModels.map((model) => {
          const isActive = activeModel?.id === model.id
          return (
            <Box
              key={model.id}
              onClick={() => setActiveModel(model)}
              sx={{
                display: "flex", alignItems: "center", gap: 1.25,
                px: 1.25, py: 0.9, borderRadius: 1.5,
                cursor: "pointer", mb: 0.25,
                backgroundColor: isActive ? "#EEF5FF" : "transparent",
                transition: "background 0.15s",
                "&:hover": { backgroundColor: isActive ? "#EEF5FF" : "#F5F4F2" },
              }}
            >
              {/* Icon circle */}
              <Box
                sx={{
                  width: 28, height: 28, borderRadius: "50%",
                  backgroundColor: isActive ? "#DBEAFE" : "#F0F0F0",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, fontSize: "0.875rem",
                }}
              >
                {model.emoji ?? "🤖"}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: "0.8125rem", fontWeight: isActive ? 700 : 500,
                    color: "#1A1A1A", lineHeight: 1.2,
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                  }}
                >
                  {model.name}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.2 }}>
                  <Box sx={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: "#22C55E", flexShrink: 0 }} />
                  <Typography sx={{ fontSize: "0.7rem", color: "#999", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {model.provider}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )
        })}
      </Box>
    </Box>
  )

  // ── RIGHT SIDEBAR ─────────────────────────────────────────
  const rightSidebar = (
    <Box
      sx={{
        width: 260,
        flexShrink: 0,
        backgroundColor: "#fff",
        borderLeft: "1px solid rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflowY: "auto",
      }}
    >
      <Box sx={{ p: 2 }}>
        {/* Active Model */}
        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em", mb: 1.5 }}>
          ACTIVE MODEL
        </Typography>

        {activeModel && (
          <Box sx={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: 2, p: 1.5, mb: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1 }}>
              <Box
                sx={{
                  width: 34, height: 34, borderRadius: "50%",
                  backgroundColor: "#F0F0F0", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontSize: "1.125rem", flexShrink: 0,
                }}
              >
                {activeModel.emoji ?? "🤖"}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, flexWrap: "wrap" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#1A1A1A" }}>
                    {activeModel.name}
                  </Typography>
                  <Chip
                    label="Live"
                    size="small"
                    sx={{ height: 17, fontSize: "0.6rem", fontWeight: 700, backgroundColor: "#DCFCE7", color: "#16A34A", borderRadius: 0.75 }}
                  />
                </Box>
                <Typography sx={{ fontSize: "0.72rem", color: "#999" }}>by {activeModel.provider}</Typography>
              </Box>
            </Box>

            <Typography sx={{ fontSize: "0.78rem", color: "#555", lineHeight: 1.55, mb: 1.25 }}>
              {activeModel.description.slice(0, 95)}...
            </Typography>

            {/* Stats */}
            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", mb: 1.5, borderTop: "1px solid rgba(0,0,0,0.06)", pt: 1.25 }}>
              <Box sx={{ textAlign: "center" }}>
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#1A1A1A" }}>
                  {activeModel.contextWindow ? `${(activeModel.contextWindow / 1000).toFixed(0)}K` : "—"}
                </Typography>
                <Typography sx={{ fontSize: "0.62rem", color: "#aaa", letterSpacing: "0.04em" }}>CONTEXT</Typography>
              </Box>
              <Box sx={{ textAlign: "center", borderLeft: "1px solid rgba(0,0,0,0.06)", borderRight: "1px solid rgba(0,0,0,0.06)" }}>
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#1A1A1A" }}>
                  {activeModel.pricing.startingAt ? `$${activeModel.pricing.startingAt}` : "Free"}
                </Typography>
                <Typography sx={{ fontSize: "0.62rem", color: "#aaa", letterSpacing: "0.04em" }}>/1M TK</Typography>
              </Box>
              <Box sx={{ textAlign: "center" }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.25 }}>
                  <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#1A1A1A" }}>{activeModel.rating}</Typography>
                  <Typography sx={{ fontSize: "0.65rem", color: "#F59E0B" }}>★</Typography>
                </Box>
                <Typography sx={{ fontSize: "0.62rem", color: "#aaa", letterSpacing: "0.04em" }}>RATING</Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  flex: 1, fontSize: "0.75rem", py: 0.5, textTransform: "none",
                  borderColor: "rgba(0,0,0,0.15)", color: "#444",
                  "&:hover": { borderColor: "#1A1A1A", backgroundColor: "transparent" },
                }}
              >
                Details
              </Button>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  flex: 1, fontSize: "0.75rem", py: 0.5, textTransform: "none",
                  borderColor: "#4DA3FF", color: "#4DA3FF",
                  "&:hover": { backgroundColor: "rgba(77,163,255,0.06)" },
                }}
              >
                Pricing
              </Button>
            </Box>
          </Box>
        )}

        {/* Usage Overview */}
        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em", mb: 1.25 }}>
          USAGE OVERVIEW
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", mb: 1.5 }}>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: "0.9rem", fontWeight: 700, color: "#1A1A1A" }}>2,498</Typography>
            <Typography sx={{ fontSize: "0.6rem", color: "#aaa", letterSpacing: "0.04em" }}>REQUESTS</Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: "0.9rem", fontWeight: 700, color: "#1A1A1A" }}>1.2s</Typography>
            <Typography sx={{ fontSize: "0.6rem", color: "#aaa", letterSpacing: "0.04em" }}>AVG LATENCY</Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: "0.9rem", fontWeight: 700, color: "#1A1A1A" }}>$3.06</Typography>
            <Typography sx={{ fontSize: "0.6rem", color: "#aaa", letterSpacing: "0.04em" }}>COST (TODAY)</Typography>
          </Box>
        </Box>

        {/* Bar chart */}
        <Box
          sx={{
            display: "flex", alignItems: "flex-end", gap: "2px",
            height: 52, mb: 2.5,
            backgroundColor: "#F8F8F8", borderRadius: 1.5,
            px: 1, py: 0.75,
          }}
        >
          {barHeights.map((h, i) => (
            <Box
              key={i}
              sx={{
                flex: 1,
                height: `${h}%`,
                backgroundColor: i >= barHeights.length - 3 ? "#4DA3FF" : "#BFDBFE",
                borderRadius: "2px 2px 0 0",
              }}
            />
          ))}
        </Box>

        {/* Quick Actions */}
        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em", mb: 1.25 }}>
          QUICK ACTIONS
        </Typography>

        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#ccc", letterSpacing: "0.06em", mb: 0.75 }}>
          NAVIGATION & TOOLS
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25, mb: 2 }}>
          {navToolLinks.map((link) => (
            <Box
              key={link.label}
              component="a"
              href={link.href}
              sx={{
                display: "flex", alignItems: "center", gap: 1,
                px: 1, py: 0.65, borderRadius: 1.5,
                textDecoration: "none", color: "#555",
                fontSize: "0.8125rem", cursor: "pointer",
                transition: "all 0.15s",
                "&:hover": { backgroundColor: "#F5F4F2", color: "#1A1A1A" },
              }}
            >
              <Typography sx={{ fontSize: "0.875rem", lineHeight: 1 }}>{link.icon}</Typography>
              <Typography sx={{ fontSize: "0.8125rem" }}>{link.label}</Typography>
            </Box>
          ))}
        </Box>

        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#ccc", letterSpacing: "0.06em", mb: 0.75 }}>
          CREATE & GENERATE
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
          {createLinks.map((item) => (
            <Box
              key={item.label}
              component="a"
              href="/marketplace"
              sx={{
                display: "flex", alignItems: "center", gap: 1,
                px: 1, py: 0.65, borderRadius: 1.5,
                textDecoration: "none", color: "#555",
                fontSize: "0.8125rem", cursor: "pointer",
                transition: "all 0.15s",
                "&:hover": { backgroundColor: "#F5F4F2", color: "#1A1A1A" },
              }}
            >
              <Typography sx={{ fontSize: "0.875rem", lineHeight: 1 }}>{item.icon}</Typography>
              <Typography sx={{ fontSize: "0.8125rem" }}>{item.label}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )

  return (
    <Box sx={{ display: "flex", height: "calc(100vh - 64px)", overflow: "hidden", backgroundColor: "#ECEAE4" }}>

      {/* Left sidebar — desktop (md+) */}
      {!isSmall && leftSidebar}

      {/* Left sidebar — mobile drawer */}
      {isSmall && (
        <Drawer
          anchor="left"
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          PaperProps={{ sx: { width: 220 } }}
        >
          {leftSidebar}
        </Drawer>
      )}

      {/* ── CENTER ────────────────────────────────────────── */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Mobile top bar */}
        {isSmall && (
          <Box sx={{ px: 2, py: 1.25, backgroundColor: "#fff", borderBottom: "1px solid rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
            <IconButton onClick={() => setSidebarOpen(true)} size="small" sx={{ color: "#555" }}>
              <MenuIcon fontSize="small" />
            </IconButton>
            <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", color: "#1A1A1A" }}>Chat Hub</Typography>
          </Box>
        )}

        {/* Messages / Welcome */}
        <Box
          sx={{
            flex: 1, overflowY: "auto",
            px: { xs: 2, md: 3 },
            py: { xs: 2, md: 3 },
            display: "flex",
            flexDirection: "column",
          }}
        >
          {messages.length === 0 ? (
            // ── WELCOME CARD ──────────────────────────────
            <Box sx={{ display: "flex", justifyContent: "center", pt: { xs: 1, md: 2 } }}>
              <Box
                sx={{
                  backgroundColor: "#fff",
                  borderRadius: 3,
                  p: { xs: 2.5, md: 3 },
                  maxWidth: 580,
                  width: "100%",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                }}
              >
                {/* Diamond icon */}
                <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                  <Box
                    sx={{
                      width: 54, height: 54, borderRadius: "50%",
                      backgroundColor: "#FDEEE8",
                      border: "1px solid rgba(0,0,0,0.06)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}
                  >
                    <Typography sx={{ fontSize: "1.5rem", lineHeight: 1 }}>✦</Typography>
                  </Box>
                </Box>

                {/* Heading */}
                <Typography
                  sx={{
                    fontSize: { xs: "1.25rem", md: "1.4rem" },
                    fontWeight: 800, color: "#1A1A1A",
                    textAlign: "center", mb: 0.75,
                  }}
                >
                  Welcome! I&apos;m here to help you 👋
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.875rem", color: "#888",
                    textAlign: "center", mb: 2.5,
                    maxWidth: 420, mx: "auto", lineHeight: 1.65,
                  }}
                >
                  No tech background needed. Tell me what you&apos;d like to{" "}
                  <Box component="strong" sx={{ color: "#1A1A1A" }}>achieve</Box>
                  {" "}— I&apos;ll help you discover what&apos;s possible, step by step.
                </Typography>

                {/* Action grid */}
                <Box
                  sx={{
                    backgroundColor: "#FDFAF6",
                    border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: 2.5, p: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.68rem", fontWeight: 700,
                      color: "#E8872A", letterSpacing: "0.07em", mb: 1.5,
                    }}
                  >
                    ✨ WHAT WOULD YOU LIKE TO DO TODAY?
                  </Typography>

                  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1 }}>
                    {actionTiles.map((tile) => (
                      <Box
                        key={tile.title}
                        onClick={() => handleSend(tile.title)}
                        sx={{
                          backgroundColor: "#fff",
                          border: "1px solid rgba(0,0,0,0.08)",
                          borderRadius: 2, p: 1.5,
                          cursor: "pointer", textAlign: "center",
                          transition: "all 0.15s",
                          "&:hover": {
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                            transform: "translateY(-1px)",
                          },
                        }}
                      >
                        <Typography sx={{ fontSize: "1.5rem", mb: 0.5, lineHeight: 1 }}>{tile.emoji}</Typography>
                        <Typography sx={{ fontSize: "0.8125rem", fontWeight: 700, color: "#1A1A1A", lineHeight: 1.3 }}>
                          {tile.title}
                        </Typography>
                        <Typography sx={{ fontSize: "0.72rem", color: "#999", lineHeight: 1.3 }}>
                          {tile.subtitle}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Typography sx={{ fontSize: "0.8125rem", color: "#bbb", textAlign: "center", mt: 2 }}>
                    Or type anything below — there are no wrong answers ↓
                  </Typography>
                </Box>
              </Box>
            </Box>
          ) : (
            // ── MESSAGES ──────────────────────────────────
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)}
            </Box>
          )}

          {/* Loading dots */}
          {loading && (
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", mt: 3 }}>
              <Avatar sx={{ width: 32, height: 32, backgroundColor: "#1A1A1A", fontSize: "0.75rem", fontWeight: 700 }}>
                N
              </Avatar>
              <Box sx={{ backgroundColor: "#fff", borderRadius: "18px 18px 18px 4px", px: 2, py: 1.5, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
                <Box sx={{ display: "flex", gap: 0.5 }}>
                  {[0, 1, 2].map((i) => (
                    <Box
                      key={i}
                      sx={{
                        width: 7, height: 7, borderRadius: "50%",
                        backgroundColor: "#4DA3FF",
                        animation: "chatPulse 1.2s ease-in-out infinite",
                        animationDelay: `${i * 0.2}s`,
                        "@keyframes chatPulse": {
                          "0%, 100%": { opacity: 0.3, transform: "scale(0.85)" },
                          "50%": { opacity: 1, transform: "scale(1)" },
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          )}
          <div ref={bottomRef} />
        </Box>

        {/* ── BOTTOM INPUT AREA ─────────────────────────────── */}
        <Box
          sx={{
            backgroundColor: "#fff",
            borderTop: "1px solid rgba(0,0,0,0.07)",
            px: { xs: 2, md: 3 },
            pt: 1.5, pb: 1.5,
            flexShrink: 0,
          }}
        >
          {/* Input box */}
          <Box
            sx={{
              border: "1px solid rgba(0,0,0,0.12)",
              borderRadius: 2,
              backgroundColor: "#fff",
              mb: 1.25,
              "&:focus-within": { borderColor: "#4DA3FF", boxShadow: "0 0 0 2px rgba(77,163,255,0.12)" },
              transition: "all 0.2s",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", px: 2, pt: 1.25, pb: 0.5 }}>
              <Box
                component="input"
                placeholder="Describe your project, ask a question, or just say hi — I'm here to help..."
                value={input}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSend(input)
                  }
                }}
                sx={{
                  flex: 1, border: "none", outline: "none",
                  fontSize: "0.9rem", color: "#1A1A1A",
                  backgroundColor: "transparent",
                  "::placeholder": { color: "#bbb" },
                }}
              />
            </Box>

            {/* Icon row */}
            <Box sx={{ display: "flex", alignItems: "center", px: 1.5, pb: 0.75, pt: 0.25, gap: 0.25 }}>
              <IconButton size="small" sx={{ color: "#ccc", "&:hover": { color: "#4DA3FF" } }}>
                <MicIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: "#ccc", "&:hover": { color: "#4DA3FF" } }}>
                <AttachFileIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton size="small" sx={{ color: "#ccc", "&:hover": { color: "#4DA3FF" } }}>
                <ImageIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <Box sx={{ flex: 1 }} />
              {/* Model pill */}
              <Box
                sx={{
                  display: "flex", alignItems: "center", gap: 0.5,
                  px: 1.25, py: 0.4,
                  border: "1px solid rgba(0,0,0,0.1)", borderRadius: 10,
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "#F5F4F2" },
                }}
              >
                <Typography sx={{ fontSize: "0.72rem", color: "#555", fontWeight: 500 }}>
                  {activeModel?.name ?? "GPT-5"}
                </Typography>
                <Typography sx={{ fontSize: "0.65rem", color: "#bbb" }}>▾</Typography>
              </Box>
              {/* Send */}
              <IconButton
                onClick={() => handleSend(input)}
                disabled={!input.trim() || loading}
                sx={{
                  ml: 0.5, width: 34, height: 34,
                  backgroundColor: "#4DA3FF", color: "#fff",
                  "&:hover": { backgroundColor: "#2F86E6" },
                  "&:disabled": { backgroundColor: "#E8E8E8", color: "#bbb" },
                }}
              >
                <SendIcon sx={{ fontSize: "0.9rem" }} />
              </IconButton>
            </Box>
          </Box>

          {/* Quick tab chips */}
          <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap", mb: 1 }}>
            {quickTabs.map((tab) => (
              <Chip
                key={tab}
                label={tab}
                size="small"
                onClick={() => setActiveTab(tab)}
                sx={{
                  height: 28, fontSize: "0.75rem",
                  backgroundColor: activeTab === tab ? "#1A1A1A" : "#EEEDE8",
                  color: activeTab === tab ? "#fff" : "#666",
                  fontWeight: activeTab === tab ? 600 : 400,
                  border: "none", cursor: "pointer",
                  "&:hover": { backgroundColor: activeTab === tab ? "#333" : "#E3E2DC" },
                  transition: "all 0.15s",
                }}
              />
            ))}
          </Box>

          {/* Suggestion bullets */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
              gap: 0,
            }}
          >
            {suggestions.map((s) => (
              <Box
                key={s}
                onClick={() => handleSend(s)}
                sx={{
                  display: "flex", alignItems: "flex-start", gap: 0.75,
                  py: 0.4, cursor: "pointer",
                  "&:hover .suggestion-text": { color: "#4DA3FF" },
                }}
              >
                <Typography sx={{ color: "#ccc", fontSize: "0.875rem", lineHeight: 1.6, flexShrink: 0 }}>•</Typography>
                <Typography
                  className="suggestion-text"
                  sx={{
                    fontSize: "0.8125rem", color: "#999",
                    lineHeight: 1.5, transition: "color 0.15s",
                  }}
                >
                  {s}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Right sidebar — large screens only */}
      {isLarge && rightSidebar}
    </Box>
  )
}
