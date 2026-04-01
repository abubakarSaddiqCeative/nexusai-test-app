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
import CloseIcon from "@mui/icons-material/Close"
import type { AIModel } from "@/types"

// ─── Types ────────────────────────────────────────────────────────────────────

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

// ─── Static Data ──────────────────────────────────────────────────────────────

const actionTiles = [
  { emoji: "📝", title: "Write content",   subtitle: "Emails, posts, stories"   },
  { emoji: "🎨", title: "Create images",   subtitle: "Art, photos, designs"     },
  { emoji: "🔧", title: "Build something", subtitle: "Apps, tools, websites"    },
  { emoji: "⚡", title: "Automate work",   subtitle: "Save hours every week"    },
  { emoji: "📊", title: "Analyse data",    subtitle: "PDFs, sheets, reports"    },
  { emoji: "🔍", title: "Just exploring",  subtitle: "Show me what's possible"  },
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
  { icon: "🛒", label: "Browse Marketplace",  href: "/marketplace" },
  { icon: "🤖", label: "Build an Agent",       href: "/agents"      },
  { icon: "📘", label: "How to use Guide",     href: "/"            },
  { icon: "✏️", label: "Prompt Engineering",   href: "/"            },
  { icon: "💰", label: "View Pricing",         href: "/"            },
  { icon: "📊", label: "AI Models Analysis",   href: "/discover"    },
]

const createLinks = [
  { icon: "🎨", label: "Image Generator" },
  { icon: "🤖", label: "Agent Builder"   },
  { icon: "📄", label: "Document AI"     },
]

const barHeights = [30, 45, 60, 40, 70, 55, 80, 50, 65, 75, 85, 60, 70, 90, 65]

// ─── AI Response Logic ────────────────────────────────────────────────────────

function generateResponse(input: string, models: AIModel[]): { content: string; models?: AIModel[] } {
  const q = input.toLowerCase()

  if (q.match(/\b(code|coding|program|developer|github|debug|script|python|javascript)\b/)) {
    const m = models.filter((x) => x.useCases.some((u) => u.toLowerCase().includes("code")) || x.tags.some((t) => t.toLowerCase().includes("code"))).slice(0, 3)
    return { content: "For coding tasks, here are the top models I'd recommend — they excel at writing, debugging, and explaining code:", models: m }
  }
  if (q.match(/\b(image|vision|visual|picture|photo|art|generate image|dall)\b/)) {
    const m = models.filter((x) => x.multimodal || x.category === "Image Generation" || x.tags.some((t) => t.toLowerCase().includes("image") || t.toLowerCase().includes("vision"))).slice(0, 3)
    return { content: "For image-related tasks — generation or visual understanding — here are the best options:", models: m }
  }
  if (q.match(/\b(fast|quick|speed|latency|real-time|realtime|instant)\b/)) {
    const m = models.filter((x) => x.speed === "Fastest" || x.speed === "Fast").slice(0, 3)
    return { content: "Need speed? These models offer the lowest latency — ideal for real-time apps:", models: m }
  }
  if (q.match(/\b(free|cheap|budget|affordable|low cost|open.source)\b/)) {
    const m = models.filter((x) => x.pricing.type === "Free" || x.pricing.type === "Freemium").slice(0, 3)
    return { content: "Looking for budget-friendly options? These models offer free or freemium access:", models: m }
  }
  if (q.match(/\b(document|pdf|analysis|analyze|summarize|rag|context|long)\b/)) {
    const m = models.filter((x) => (x.contextWindow ?? 0) > 100000).sort((a, b) => (b.contextWindow ?? 0) - (a.contextWindow ?? 0)).slice(0, 3)
    return { content: "For document analysis and long-context tasks, you'll need models with large context windows:", models: m }
  }
  if (q.match(/\b(multimodal|audio|video|voice|multi-modal)\b/)) {
    const m = models.filter((x) => x.multimodal).slice(0, 3)
    return { content: "These multimodal models handle text, images, and more in a single conversation:", models: m }
  }
  if (q.match(/\b(best|top|recommend|suggest|popular|favourite)\b/)) {
    const m = models.filter((x) => x.featured || x.badge === "Hot").slice(0, 4)
    return { content: "Here are our most popular and highly-rated models — trusted by thousands of builders:", models: m }
  }
  if (q.match(/\b(compare|vs|versus|difference|better)\b/)) {
    const m = models.filter((x) => q.includes(x.name.toLowerCase()) || q.includes(x.provider.toLowerCase())).slice(0, 2)
    if (m.length >= 1) return { content: "Here's a side-by-side look at the models you mentioned:", models: m }
    return { content: "Head to the Marketplace to compare models by category, price, and speed side by side." }
  }
  if (q.match(/\b(agent|autonomous|workflow|pipeline|automate)\b/)) {
    const m = models.filter((x) => x.tags.some((t) => t.toLowerCase().includes("agent") || t.toLowerCase().includes("tool"))).slice(0, 3)
    return { content: "Building AI agents? These models support tool use, function calling, and multi-step reasoning:", models: m.length ? m : models.filter((x) => x.category === "Language Model").slice(0, 3) }
  }
  return {
    content: "Great question! NexusAI gives you access to 525+ AI models. Here are some popular picks to get you started:",
    models: models.filter((x) => x.featured).slice(0, 3),
  }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ChatModelCard({ model }: { model: AIModel }) {
  return (
    <Box
      component="a"
      href="/marketplace"
      sx={{
        display: "block", backgroundColor: "#F8F7F5", borderRadius: 2,
        p: 1.5, border: "1px solid rgba(0,0,0,0.07)", textDecoration: "none",
        transition: "all 0.15s",
        "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transform: "translateY(-1px)" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
        <Typography sx={{ fontSize: "1.25rem" }}>{model.emoji ?? "🤖"}</Typography>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#1A1A1A", lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {model.name}
          </Typography>
          <Typography sx={{ fontSize: "0.75rem", color: "#888" }}>{model.provider}</Typography>
        </Box>
        {model.badge && (
          <Chip label={model.badge} size="small" sx={{ height: 20, fontSize: "0.65rem", fontWeight: 700, backgroundColor: model.badge === "Hot" ? "#FF4500" : model.badge === "New" ? "#2E7D32" : "#1565C0", color: "#fff", flexShrink: 0 }} />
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
    <Box sx={{ display: "flex", flexDirection: isUser ? "row-reverse" : "row", gap: { xs: 1, sm: 1.5 }, alignItems: "flex-start" }}>
      <Avatar sx={{ width: { xs: 28, sm: 32 }, height: { xs: 28, sm: 32 }, flexShrink: 0, backgroundColor: isUser ? "#4DA3FF" : "#1A1A1A", fontSize: "0.75rem", fontWeight: 700 }}>
        {isUser ? "U" : "N"}
      </Avatar>
      <Box sx={{ maxWidth: { xs: "85%", sm: "75%" }, display: "flex", flexDirection: "column", gap: 1 }}>
        <Box sx={{ backgroundColor: isUser ? "#4DA3FF" : "#fff", color: isUser ? "#fff" : "#1A1A1A", borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px", px: { xs: 1.5, sm: 2 }, py: 1.25, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", fontSize: { xs: "0.875rem", sm: "0.9rem" }, lineHeight: 1.6 }}>
          {message.content}
        </Box>
        {message.models && message.models.length > 0 && (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }, gap: 1 }}>
            {message.models.map((m) => <ChatModelCard key={m.id} model={m} />)}
          </Box>
        )}
      </Box>
    </Box>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function ChatPageClient({ models }: ChatPageClientProps) {
  const theme = useTheme()
  // xs/sm  → mobile   (< 900px)
  // md     → tablet   (900–1199px): left sidebar visible, no right
  // lg+    → desktop  (≥ 1200px):  both sidebars visible
  const isMobile  = useMediaQuery(theme.breakpoints.down("md"))   // < 900
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"))      // ≥ 1200

  const [messages,    setMessages]    = useState<Message[]>([])
  const [input,       setInput]       = useState("")
  const [loading,     setLoading]     = useState(false)
  const [activeModel, setActiveModel] = useState<AIModel>(() => models.find((m) => m.featured) ?? models[0])
  const [activeTab,   setActiveTab]   = useState("Use cases")
  const [modelSearch, setModelSearch] = useState("")
  const [leftOpen,    setLeftOpen]    = useState(false)   // mobile left drawer
  const [rightOpen,   setRightOpen]   = useState(false)   // mobile right drawer
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = useCallback((text: string) => {
    const q = text.trim()
    if (!q || loading) return
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: q, timestamp: new Date() }])
    setInput("")
    setLoading(true)
    setTimeout(() => {
      const { content, models: suggested } = generateResponse(q, models)
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: "assistant", content, models: suggested, timestamp: new Date() }])
      setLoading(false)
    }, 800)
  }, [loading, models])

  const filteredModels = models
    .filter((m) => m.name.toLowerCase().includes(modelSearch.toLowerCase()) || m.provider.toLowerCase().includes(modelSearch.toLowerCase()))
    .slice(0, 40)

  // ── LEFT SIDEBAR CONTENT ───────────────────────────────────────────────────
  const LeftContent = (
    <Box sx={{ width: 220, flexShrink: 0, backgroundColor: "#fff", display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      <Box sx={{ px: 2, pt: 2, pb: 1.25 }}>
        {/* Mobile close */}
        {isMobile && (
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
            <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em" }}>MODELS</Typography>
            <IconButton size="small" onClick={() => setLeftOpen(false)} sx={{ color: "#aaa" }}><CloseIcon sx={{ fontSize: 18 }} /></IconButton>
          </Box>
        )}
        {!isMobile && (
          <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em", mb: 1.25 }}>MODELS</Typography>
        )}
        {/* Search */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, backgroundColor: "#F5F4F2", borderRadius: 1.5, px: 1.25, py: 0.75, border: "1px solid rgba(0,0,0,0.06)" }}>
          <SearchIcon sx={{ fontSize: 15, color: "#bbb" }} />
          <Box
            component="input"
            placeholder="Search 525 models..."
            value={modelSearch}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setModelSearch(e.target.value)}
            sx={{ flex: 1, border: "none", outline: "none", fontSize: "0.8rem", color: "#1A1A1A", backgroundColor: "transparent", "::placeholder": { color: "#bbb" } }}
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
              onClick={() => { setActiveModel(model); if (isMobile) setLeftOpen(false) }}
              sx={{
                display: "flex", alignItems: "center", gap: 1.25,
                px: 1.25, py: 0.9, borderRadius: 1.5, cursor: "pointer", mb: 0.25,
                backgroundColor: isActive ? "#EEF5FF" : "transparent",
                transition: "background 0.15s",
                "&:hover": { backgroundColor: isActive ? "#EEF5FF" : "#F5F4F2" },
              }}
            >
              <Box sx={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: isActive ? "#DBEAFE" : "#F0F0F0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.875rem" }}>
                {model.emoji ?? "🤖"}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontSize: "0.8125rem", fontWeight: isActive ? 700 : 500, color: "#1A1A1A", lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {model.name}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.2 }}>
                  <Box sx={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: "#22C55E", flexShrink: 0 }} />
                  <Typography sx={{ fontSize: "0.7rem", color: "#999", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{model.provider}</Typography>
                </Box>
              </Box>
            </Box>
          )
        })}
      </Box>
    </Box>
  )

  // ── RIGHT SIDEBAR CONTENT ──────────────────────────────────────────────────
  const RightContent = (
    <Box sx={{ width: { xs: "100%", lg: 260 }, backgroundColor: "#fff", display: "flex", flexDirection: "column", height: "100%", overflowY: "auto" }}>
      <Box sx={{ p: 2 }}>
        {/* Mobile close */}
        {!isDesktop && (
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
            <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em" }}>ACTIVE MODEL</Typography>
            <IconButton size="small" onClick={() => setRightOpen(false)} sx={{ color: "#aaa" }}><CloseIcon sx={{ fontSize: 18 }} /></IconButton>
          </Box>
        )}
        {isDesktop && (
          <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em", mb: 1.5 }}>ACTIVE MODEL</Typography>
        )}

        {/* Active model card */}
        {activeModel && (
          <Box sx={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: 2, p: 1.5, mb: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1 }}>
              <Box sx={{ width: 34, height: 34, borderRadius: "50%", backgroundColor: "#F0F0F0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.125rem", flexShrink: 0 }}>
                {activeModel.emoji ?? "🤖"}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, flexWrap: "wrap" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#1A1A1A" }}>{activeModel.name}</Typography>
                  <Chip label="Live" size="small" sx={{ height: 17, fontSize: "0.6rem", fontWeight: 700, backgroundColor: "#DCFCE7", color: "#16A34A", borderRadius: 0.75 }} />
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
              <Button variant="outlined" size="small" sx={{ flex: 1, fontSize: "0.75rem", py: 0.5, textTransform: "none", borderColor: "rgba(0,0,0,0.15)", color: "#444", "&:hover": { borderColor: "#1A1A1A", backgroundColor: "transparent" } }}>Details</Button>
              <Button variant="outlined" size="small" sx={{ flex: 1, fontSize: "0.75rem", py: 0.5, textTransform: "none", borderColor: "#4DA3FF", color: "#4DA3FF", "&:hover": { backgroundColor: "rgba(77,163,255,0.06)" } }}>Pricing</Button>
            </Box>
          </Box>
        )}

        {/* Usage Overview */}
        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em", mb: 1.25 }}>USAGE OVERVIEW</Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", mb: 1.5 }}>
          {[["2,498","REQUESTS"],["1.2s","AVG LATENCY"],["$3.06","COST (TODAY)"]].map(([val, lbl]) => (
            <Box key={lbl} sx={{ textAlign: "center" }}>
              <Typography sx={{ fontSize: "0.88rem", fontWeight: 700, color: "#1A1A1A" }}>{val}</Typography>
              <Typography sx={{ fontSize: "0.58rem", color: "#aaa", letterSpacing: "0.04em" }}>{lbl}</Typography>
            </Box>
          ))}
        </Box>
        {/* Bar chart */}
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: "2px", height: 52, mb: 2.5, backgroundColor: "#F8F8F8", borderRadius: 1.5, px: 1, py: 0.75 }}>
          {barHeights.map((h, i) => (
            <Box key={i} sx={{ flex: 1, height: `${h}%`, backgroundColor: i >= barHeights.length - 3 ? "#4DA3FF" : "#BFDBFE", borderRadius: "2px 2px 0 0" }} />
          ))}
        </Box>

        {/* Quick Actions */}
        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#aaa", letterSpacing: "0.09em", mb: 1 }}>QUICK ACTIONS</Typography>
        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#ccc", letterSpacing: "0.06em", mb: 0.75 }}>NAVIGATION & TOOLS</Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25, mb: 2 }}>
          {navToolLinks.map((link) => (
            <Box key={link.label} component="a" href={link.href} sx={{ display: "flex", alignItems: "center", gap: 1, px: 1, py: 0.65, borderRadius: 1.5, textDecoration: "none", color: "#555", cursor: "pointer", transition: "all 0.15s", "&:hover": { backgroundColor: "#F5F4F2", color: "#1A1A1A" } }}>
              <Typography sx={{ fontSize: "0.875rem", lineHeight: 1 }}>{link.icon}</Typography>
              <Typography sx={{ fontSize: "0.8125rem" }}>{link.label}</Typography>
            </Box>
          ))}
        </Box>
        <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#ccc", letterSpacing: "0.06em", mb: 0.75 }}>CREATE & GENERATE</Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
          {createLinks.map((item) => (
            <Box key={item.label} component="a" href="/marketplace" sx={{ display: "flex", alignItems: "center", gap: 1, px: 1, py: 0.65, borderRadius: 1.5, textDecoration: "none", color: "#555", cursor: "pointer", transition: "all 0.15s", "&:hover": { backgroundColor: "#F5F4F2", color: "#1A1A1A" } }}>
              <Typography sx={{ fontSize: "0.875rem", lineHeight: 1 }}>{item.icon}</Typography>
              <Typography sx={{ fontSize: "0.8125rem" }}>{item.label}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )

  // ── RENDER ─────────────────────────────────────────────────────────────────
  return (
    <Box sx={{ display: "flex", height: "calc(100vh - 64px)", overflow: "hidden", backgroundColor: "#ECEAE4" }}>

      {/* ── LEFT: permanent on md+, drawer on mobile ── */}
      {!isMobile ? (
        <Box sx={{ borderRight: "1px solid rgba(0,0,0,0.08)" }}>{LeftContent}</Box>
      ) : (
        <Drawer anchor="left" open={leftOpen} onClose={() => setLeftOpen(false)}
          PaperProps={{ sx: { width: 260, border: "none" } }}>
          {LeftContent}
        </Drawer>
      )}

      {/* ── CENTER ─────────────────────────────────────── */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>

        {/* Mobile top bar */}
        {isMobile && (
          <Box sx={{ px: 2, py: 1.25, backgroundColor: "#fff", borderBottom: "1px solid rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
            <IconButton onClick={() => setLeftOpen(true)} size="small" sx={{ color: "#555" }}>
              <MenuIcon fontSize="small" />
            </IconButton>
            <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", color: "#1A1A1A", flex: 1 }}>Chat Hub</Typography>
            {/* Active model pill — taps open right drawer on mobile */}
            <Box
              onClick={() => setRightOpen(true)}
              sx={{ display: "flex", alignItems: "center", gap: 0.75, px: 1.25, py: 0.5, border: "1px solid rgba(0,0,0,0.1)", borderRadius: 10, cursor: "pointer", backgroundColor: "#F5F4F2" }}
            >
              <Typography sx={{ fontSize: "0.875rem", lineHeight: 1 }}>{activeModel?.emoji ?? "🤖"}</Typography>
              <Typography sx={{ fontSize: "0.72rem", color: "#555", fontWeight: 600, maxWidth: 80, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {activeModel?.name ?? "GPT-5"}
              </Typography>
            </Box>
          </Box>
        )}

        {/* Messages / Welcome */}
        <Box sx={{ flex: 1, overflowY: "auto", px: { xs: 1.5, sm: 2, md: 3 }, py: { xs: 2, md: 3 }, display: "flex", flexDirection: "column" }}>
          {messages.length === 0 ? (

            // ── WELCOME CARD ──────────────────────────────────────────────
            <Box sx={{ display: "flex", justifyContent: "center", pt: { xs: 0.5, md: 2 } }}>
              <Box sx={{ backgroundColor: "#fff", borderRadius: 3, p: { xs: 2, sm: 2.5, md: 3 }, maxWidth: 580, width: "100%", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                {/* Icon */}
                <Box sx={{ display: "flex", justifyContent: "center", mb: { xs: 1.5, md: 2 } }}>
                  <Box sx={{ width: { xs: 44, md: 54 }, height: { xs: 44, md: 54 }, borderRadius: "50%", backgroundColor: "#FDEEE8", border: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography sx={{ fontSize: { xs: "1.25rem", md: "1.5rem" }, lineHeight: 1 }}>✦</Typography>
                  </Box>
                </Box>

                <Typography sx={{ fontSize: { xs: "1.125rem", sm: "1.25rem", md: "1.375rem" }, fontWeight: 800, color: "#1A1A1A", textAlign: "center", mb: 0.75 }}>
                  Welcome! I&apos;m here to help you 👋
                </Typography>
                <Typography sx={{ fontSize: { xs: "0.8125rem", sm: "0.875rem" }, color: "#888", textAlign: "center", mb: { xs: 2, md: 2.5 }, maxWidth: 420, mx: "auto", lineHeight: 1.65 }}>
                  No tech background needed. Tell me what you&apos;d like to{" "}
                  <Box component="strong" sx={{ color: "#1A1A1A" }}>achieve</Box>
                  {" "}— I&apos;ll help you discover what&apos;s possible, step by step.
                </Typography>

                {/* Action grid */}
                <Box sx={{ backgroundColor: "#FDFAF6", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 2.5, p: { xs: 1.5, md: 2 } }}>
                  <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#E8872A", letterSpacing: "0.07em", mb: { xs: 1, md: 1.5 } }}>
                    ✨ WHAT WOULD YOU LIKE TO DO TODAY?
                  </Typography>
                  <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)" }, gap: { xs: 0.75, sm: 1 } }}>
                    {actionTiles.map((tile) => (
                      <Box
                        key={tile.title}
                        onClick={() => handleSend(tile.title)}
                        sx={{
                          backgroundColor: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 2,
                          p: { xs: 1.25, sm: 1.5 }, cursor: "pointer", textAlign: "center",
                          transition: "all 0.15s",
                          "&:hover": { boxShadow: "0 2px 8px rgba(0,0,0,0.1)", transform: "translateY(-1px)" },
                          "&:active": { transform: "scale(0.97)" },
                        }}
                      >
                        <Typography sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" }, mb: 0.5, lineHeight: 1 }}>{tile.emoji}</Typography>
                        <Typography sx={{ fontSize: { xs: "0.75rem", sm: "0.8125rem" }, fontWeight: 700, color: "#1A1A1A", lineHeight: 1.3 }}>{tile.title}</Typography>
                        <Typography sx={{ fontSize: { xs: "0.7rem", sm: "0.72rem" }, color: "#999", lineHeight: 1.3, display: { xs: "none", sm: "block" } }}>{tile.subtitle}</Typography>
                      </Box>
                    ))}
                  </Box>
                  <Typography sx={{ fontSize: { xs: "0.75rem", sm: "0.8125rem" }, color: "#bbb", textAlign: "center", mt: { xs: 1.5, md: 2 } }}>
                    Or type anything below — there are no wrong answers ↓
                  </Typography>
                </Box>
              </Box>
            </Box>

          ) : (

            // ── MESSAGES ─────────────────────────────────────────────────
            <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 2, sm: 3 } }}>
              {messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)}
            </Box>

          )}

          {/* Loading */}
          {loading && (
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", mt: 3 }}>
              <Avatar sx={{ width: 32, height: 32, backgroundColor: "#1A1A1A", fontSize: "0.75rem", fontWeight: 700 }}>N</Avatar>
              <Box sx={{ backgroundColor: "#fff", borderRadius: "18px 18px 18px 4px", px: 2, py: 1.5, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
                <Box sx={{ display: "flex", gap: 0.5 }}>
                  {[0, 1, 2].map((i) => (
                    <Box key={i} sx={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "#4DA3FF", animation: "chatPulse 1.2s ease-in-out infinite", animationDelay: `${i * 0.2}s`, "@keyframes chatPulse": { "0%,100%": { opacity: 0.3, transform: "scale(0.85)" }, "50%": { opacity: 1, transform: "scale(1)" } } }} />
                  ))}
                </Box>
              </Box>
            </Box>
          )}
          <div ref={bottomRef} />
        </Box>

        {/* ── BOTTOM INPUT ──────────────────────────────────────────────── */}
        <Box sx={{ backgroundColor: "#fff", borderTop: "1px solid rgba(0,0,0,0.07)", px: { xs: 1.5, sm: 2, md: 3 }, pt: 1.25, pb: { xs: 1.5, md: 1.25 }, flexShrink: 0 }}>

          {/* Input box */}
          <Box sx={{ border: "1px solid rgba(0,0,0,0.12)", borderRadius: 2, backgroundColor: "#fff", mb: 1, "&:focus-within": { borderColor: "#4DA3FF", boxShadow: "0 0 0 2px rgba(77,163,255,0.1)" }, transition: "all 0.2s" }}>
            <Box sx={{ display: "flex", alignItems: "center", px: { xs: 1.5, sm: 2 }, pt: { xs: 1, sm: 1.25 }, pb: 0.5 }}>
              <Box
                component="input"
                placeholder={isMobile ? "Ask anything..." : "Describe your project, ask a question, or just say hi — I'm here to help..."}
                value={input}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(input) } }}
                sx={{ flex: 1, border: "none", outline: "none", fontSize: { xs: "0.875rem", sm: "0.9rem" }, color: "#1A1A1A", backgroundColor: "transparent", "::placeholder": { color: "#bbb" } }}
              />
            </Box>
            {/* Icon row */}
            <Box sx={{ display: "flex", alignItems: "center", px: { xs: 1, sm: 1.5 }, pb: 0.75, pt: 0.25, gap: 0.25 }}>
              <IconButton size="small" sx={{ color: "#ccc", "&:hover": { color: "#4DA3FF" } }}><MicIcon sx={{ fontSize: { xs: 16, sm: 18 } }} /></IconButton>
              <IconButton size="small" sx={{ color: "#ccc", "&:hover": { color: "#4DA3FF" } }}><AttachFileIcon sx={{ fontSize: { xs: 16, sm: 18 } }} /></IconButton>
              <IconButton size="small" sx={{ color: "#ccc", "&:hover": { color: "#4DA3FF" } }}><ImageIcon sx={{ fontSize: { xs: 16, sm: 18 } }} /></IconButton>
              <Box sx={{ flex: 1 }} />
              {/* Model pill */}
              <Box
                onClick={() => isMobile ? setRightOpen(true) : undefined}
                sx={{ display: "flex", alignItems: "center", gap: 0.5, px: { xs: 1, sm: 1.25 }, py: 0.4, border: "1px solid rgba(0,0,0,0.1)", borderRadius: 10, cursor: "pointer", "&:hover": { backgroundColor: "#F5F4F2" } }}
              >
                <Typography sx={{ fontSize: { xs: "0.7rem", sm: "0.72rem" }, color: "#555", fontWeight: 500, maxWidth: { xs: 60, sm: 80 }, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {activeModel?.name ?? "GPT-5"}
                </Typography>
                <Typography sx={{ fontSize: "0.65rem", color: "#bbb" }}>▾</Typography>
              </Box>
              {/* Send */}
              <IconButton
                onClick={() => handleSend(input)}
                disabled={!input.trim() || loading}
                sx={{ ml: 0.5, width: { xs: 30, sm: 34 }, height: { xs: 30, sm: 34 }, backgroundColor: "#4DA3FF", color: "#fff", "&:hover": { backgroundColor: "#2F86E6" }, "&:disabled": { backgroundColor: "#E8E8E8", color: "#bbb" } }}
              >
                <SendIcon sx={{ fontSize: { xs: "0.8rem", sm: "0.9rem" } }} />
              </IconButton>
            </Box>
          </Box>

          {/* Quick tabs — horizontally scrollable on mobile */}
          <Box
            sx={{
              display: "flex", gap: 0.75, mb: { xs: 0.75, sm: 1 },
              overflowX: "auto",
              "&::-webkit-scrollbar": { display: "none" },
              scrollbarWidth: "none",
              flexWrap: { xs: "nowrap", md: "wrap" },
            }}
          >
            {quickTabs.map((tab) => (
              <Chip
                key={tab}
                label={tab}
                size="small"
                onClick={() => setActiveTab(tab)}
                sx={{
                  height: { xs: 26, sm: 28 }, fontSize: { xs: "0.7rem", sm: "0.75rem" },
                  flexShrink: 0,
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

          {/* Suggestions — hidden on xs, 1-col on sm, 2-col on md+ */}
          <Box sx={{ display: { xs: "none", sm: "grid" }, gridTemplateColumns: { sm: "1fr", md: "repeat(2, 1fr)" }, gap: 0 }}>
            {suggestions.map((s) => (
              <Box
                key={s}
                onClick={() => handleSend(s)}
                sx={{ display: "flex", alignItems: "flex-start", gap: 0.75, py: 0.35, cursor: "pointer", "&:hover .sug": { color: "#4DA3FF" } }}
              >
                <Typography sx={{ color: "#ccc", fontSize: "0.875rem", lineHeight: 1.6, flexShrink: 0 }}>•</Typography>
                <Typography className="sug" sx={{ fontSize: "0.8rem", color: "#999", lineHeight: 1.5, transition: "color 0.15s" }}>{s}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ── RIGHT: permanent on lg+, bottom-sheet drawer on mobile/tablet ── */}
      {isDesktop ? (
        <Box sx={{ borderLeft: "1px solid rgba(0,0,0,0.08)" }}>{RightContent}</Box>
      ) : (
        <Drawer
          anchor="right"
          open={rightOpen}
          onClose={() => setRightOpen(false)}
          PaperProps={{ sx: { width: { xs: "85vw", sm: 320 }, border: "none" } }}
        >
          {RightContent}
        </Drawer>
      )}

    </Box>
  )
}
