"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import {
  Box,
  Typography,
  TextField,
  IconButton,
  Avatar,
  Chip,
  Divider,
  Button,
  useMediaQuery,
  useTheme,
  Drawer,
} from "@mui/material"
import SendIcon from "@mui/icons-material/Send"
import AddIcon from "@mui/icons-material/Add"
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

const SUGGESTED_PROMPTS = [
  "What's the best model for coding?",
  "Which models support image input?",
  "Recommend a free model for beginners",
  "What's the fastest model available?",
  "Compare GPT-4o vs Claude Sonnet",
  "Best model for document analysis?",
]

function generateResponse(input: string, models: AIModel[]): { content: string; models?: AIModel[] } {
  const q = input.toLowerCase()

  // Code / programming
  if (q.match(/\b(code|coding|program|developer|github|debug|script|python|javascript)\b/)) {
    const codeModels = models.filter((m) =>
      m.useCases.some((u) => u.toLowerCase().includes("code")) ||
      m.tags.some((t) => t.toLowerCase().includes("code"))
    ).slice(0, 3)
    return {
      content: `For coding tasks, here are the top models I'd recommend. These excel at writing, debugging, and explaining code across all major languages:`,
      models: codeModels,
    }
  }

  // Image / vision
  if (q.match(/\b(image|vision|visual|picture|photo|art|generate image|dall)\b/)) {
    const visionModels = models.filter((m) =>
      m.multimodal ||
      m.category === "Image Generation" ||
      m.tags.some((t) => t.toLowerCase().includes("image") || t.toLowerCase().includes("vision"))
    ).slice(0, 3)
    return {
      content: `For image-related tasks — whether generation or visual understanding — here are the best options:`,
      models: visionModels,
    }
  }

  // Fast / speed
  if (q.match(/\b(fast|quick|speed|latency|real-time|realtime|instant)\b/)) {
    const fastModels = models
      .filter((m) => m.speed === "Fastest" || m.speed === "Fast")
      .slice(0, 3)
    return {
      content: `Need speed? These models offer the lowest latency — ideal for real-time apps and interactive experiences:`,
      models: fastModels,
    }
  }

  // Free / cheap / budget
  if (q.match(/\b(free|cheap|budget|affordable|low cost|open.source)\b/)) {
    const freeModels = models.filter((m) => m.pricing.type === "Free" || m.pricing.type === "Freemium").slice(0, 3)
    return {
      content: `Looking for budget-friendly options? These models offer free or freemium access:`,
      models: freeModels,
    }
  }

  // Document / analysis / RAG
  if (q.match(/\b(document|pdf|analysis|analyze|summarize|rag|context|long)\b/)) {
    const docModels = models
      .filter((m) => (m.contextWindow ?? 0) > 100000)
      .sort((a, b) => (b.contextWindow ?? 0) - (a.contextWindow ?? 0))
      .slice(0, 3)
    return {
      content: `For document analysis and long-context tasks, you'll want models with large context windows:`,
      models: docModels,
    }
  }

  // Multimodal
  if (q.match(/\b(multimodal|audio|video|voice|multi-modal)\b/)) {
    const mmModels = models.filter((m) => m.multimodal).slice(0, 3)
    return {
      content: `These multimodal models can handle text, images, and more in a single conversation:`,
      models: mmModels,
    }
  }

  // Best / top / recommend
  if (q.match(/\b(best|top|recommend|suggest|popular|favourite)\b/)) {
    const topModels = models.filter((m) => m.featured || m.badge === "Hot").slice(0, 4)
    return {
      content: `Here are our most popular and highly-rated models right now — trusted by thousands of builders:`,
      models: topModels,
    }
  }

  // Compare
  if (q.match(/\b(compare|vs|versus|difference|better)\b/)) {
    const mentionedModels = models
      .filter((m) => q.includes(m.name.toLowerCase()) || q.includes(m.provider.toLowerCase()))
      .slice(0, 2)
    if (mentionedModels.length >= 1) {
      return {
        content: `Here's a side-by-side look at the models you mentioned. Check the Marketplace for full benchmarks and pricing details:`,
        models: mentionedModels,
      }
    }
    return {
      content: `To compare models effectively, head over to the **Marketplace** where you can filter by category, price, and speed side by side. Want me to recommend models for a specific use case instead?`,
    }
  }

  // Agent
  if (q.match(/\b(agent|autonomous|workflow|pipeline|automate)\b/)) {
    const agentModels = models.filter((m) =>
      m.tags.some((t) => t.toLowerCase().includes("agent") || t.toLowerCase().includes("tool"))
    ).slice(0, 3)
    return {
      content: `Building AI agents? These models support tool use, function calling, and multi-step reasoning:`,
      models: agentModels.length ? agentModels : models.filter((m) => m.category === "Language Model").slice(0, 3),
    }
  }

  // Default
  return {
    content: `Great question! NexusAI gives you access to 525+ AI models from top labs. Here are some of our most popular picks to get you started — or try one of the prompts below to explore by use case:`,
    models: models.filter((m) => m.featured).slice(0, 3),
  }
}

function ModelCard({ model }: { model: AIModel }) {
  return (
    <Box
      component="a"
      href={`/marketplace`}
      sx={{
        display: "block",
        backgroundColor: "#F5F0EB",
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
          <Typography sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#1A1A1A", lineHeight: 1.2 }}>
            {model.name}
          </Typography>
          <Typography sx={{ fontSize: "0.75rem", color: "#888" }}>{model.provider}</Typography>
        </Box>
        {model.badge && (
          <Chip
            label={model.badge}
            size="small"
            sx={{
              ml: "auto",
              height: 20,
              fontSize: "0.65rem",
              fontWeight: 700,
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
        {model.pricing.type === "Free"
          ? "Free"
          : model.pricing.startingAt
          ? `From $${model.pricing.startingAt}${model.pricing.unit ?? ""}`
          : model.pricing.type}
      </Typography>
    </Box>
  )
}

function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user"

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isUser ? "row-reverse" : "row",
        gap: 1.5,
        alignItems: "flex-start",
      }}
    >
      <Avatar
        sx={{
          width: 32,
          height: 32,
          flexShrink: 0,
          backgroundColor: isUser ? "#4DA3FF" : "#1A1A1A",
          fontSize: "0.75rem",
          fontWeight: 700,
        }}
      >
        {isUser ? "U" : "N"}
      </Avatar>
      <Box sx={{ maxWidth: "75%", display: "flex", flexDirection: "column", gap: 1 }}>
        <Box
          sx={{
            backgroundColor: isUser ? "#4DA3FF" : "#fff",
            color: isUser ? "#fff" : "#1A1A1A",
            borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
            px: 2,
            py: 1.25,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            fontSize: "0.9rem",
            lineHeight: 1.6,
          }}
        >
          {message.content}
        </Box>
        {message.models && message.models.length > 0 && (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 1 }}>
            {message.models.map((m) => (
              <ModelCard key={m.id} model={m} />
            ))}
          </Box>
        )}
      </Box>
    </Box>
  )
}

export function ChatPageClient({ models }: ChatPageClientProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = useCallback(
    (text: string) => {
      const q = text.trim()
      if (!q || loading) return

      const userMsg: Message = {
        id: `u-${Date.now()}`,
        role: "user",
        content: q,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, userMsg])
      setInput("")
      setLoading(true)

      setTimeout(() => {
        const { content, models: suggestedModels } = generateResponse(q, models)
        const assistantMsg: Message = {
          id: `a-${Date.now()}`,
          role: "assistant",
          content,
          models: suggestedModels,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, assistantMsg])
        setLoading(false)
      }, 800)
    },
    [loading, models]
  )

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend(input)
    }
  }

  const handleNewChat = () => {
    setMessages([])
    setInput("")
    setSidebarOpen(false)
  }

  const sidebar = (
    <Box
      sx={{
        width: 260,
        height: "100%",
        backgroundColor: "#1A1A1A",
        display: "flex",
        flexDirection: "column",
        p: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
        <Box
          sx={{
            width: 28,
            height: 28,
            backgroundColor: "#4DA3FF",
            borderRadius: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 800,
            fontSize: "0.75rem",
          }}
        >
          N
        </Box>
        <Typography sx={{ fontWeight: 700, color: "#fff", fontSize: "1rem" }}>NexusAI Chat</Typography>
      </Box>

      <Button
        onClick={handleNewChat}
        startIcon={<AddIcon />}
        fullWidth
        variant="outlined"
        sx={{
          borderColor: "rgba(255,255,255,0.2)",
          color: "#fff",
          borderRadius: 2,
          mb: 3,
          "&:hover": { borderColor: "rgba(255,255,255,0.4)", backgroundColor: "rgba(255,255,255,0.05)" },
        }}
      >
        New Chat
      </Button>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mb: 2 }} />

      <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em", mb: 1.5 }}>
        QUICK EXPLORE
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        {["Best for coding", "Fastest models", "Free models", "Image generation", "Long context"].map((label) => (
          <Button
            key={label}
            onClick={() => { handleSend(label); setSidebarOpen(false) }}
            sx={{
              color: "rgba(255,255,255,0.7)",
              justifyContent: "flex-start",
              fontSize: "0.8rem",
              borderRadius: 1.5,
              px: 1.5,
              py: 0.75,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.08)", color: "#fff" },
            }}
          >
            {label}
          </Button>
        ))}
      </Box>

      <Box sx={{ flex: 1 }} />
      <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mb: 2 }} />
      <Button
        component="a"
        href="/marketplace"
        sx={{
          color: "rgba(255,255,255,0.6)",
          justifyContent: "flex-start",
          fontSize: "0.8rem",
          "&:hover": { color: "#fff" },
        }}
      >
        Browse Marketplace →
      </Button>
    </Box>
  )

  return (
    <Box sx={{ display: "flex", height: "calc(100vh - 64px)", overflow: "hidden" }}>
      {/* Desktop sidebar */}
      {!isMobile && sidebar}

      {/* Mobile drawer */}
      {isMobile && (
        <Drawer anchor="left" open={sidebarOpen} onClose={() => setSidebarOpen(false)}
          PaperProps={{ sx: { backgroundColor: "transparent", boxShadow: "none" } }}>
          {sidebar}
        </Drawer>
      )}

      {/* Main chat area */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: "#F5F0EB", overflow: "hidden" }}>
        {/* Chat header */}
        <Box
          sx={{
            px: 2.5,
            py: 1.5,
            backgroundColor: "#fff",
            borderBottom: "1px solid rgba(0,0,0,0.07)",
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexShrink: 0,
          }}
        >
          {isMobile && (
            <IconButton onClick={() => setSidebarOpen(true)} size="small" sx={{ color: "#555" }}>
              <MenuIcon />
            </IconButton>
          )}
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#22C55E", flexShrink: 0 }} />
          <Typography sx={{ fontWeight: 700, color: "#1A1A1A", fontSize: "0.95rem" }}>Guided Discovery Chat</Typography>
          <Typography sx={{ fontSize: "0.8rem", color: "#888", ml: "auto" }}>
            {models.length}+ models indexed
          </Typography>
        </Box>

        {/* Messages area */}
        <Box sx={{ flex: 1, overflowY: "auto", px: { xs: 2, md: 4 }, py: 3, display: "flex", flexDirection: "column", gap: 3 }}>
          {messages.length === 0 ? (
            /* Welcome screen */
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, textAlign: "center" }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  backgroundColor: "#4DA3FF",
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 3,
                  boxShadow: "0 4px 16px rgba(77,163,255,0.3)",
                }}
              >
                <Typography sx={{ fontSize: "1.75rem" }}>✦</Typography>
              </Box>
              <Typography sx={{ fontSize: "1.5rem", fontWeight: 800, color: "#1A1A1A", mb: 1 }}>
                Find your perfect AI model
              </Typography>
              <Typography sx={{ fontSize: "0.9375rem", color: "#666", mb: 4, maxWidth: 480 }}>
                Describe what you want to build or ask me anything about the 525+ models in our marketplace — I&apos;ll guide you to the right one.
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "center", maxWidth: 560 }}>
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <Chip
                    key={prompt}
                    label={prompt}
                    onClick={() => handleSend(prompt)}
                    clickable
                    sx={{
                      backgroundColor: "#fff",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#1A1A1A",
                      fontSize: "0.8125rem",
                      "&:hover": { backgroundColor: "#4DA3FF", color: "#fff", borderColor: "#4DA3FF" },
                      transition: "all 0.15s",
                    }}
                  />
                ))}
              </Box>
            </Box>
          ) : (
            messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)
          )}

          {loading && (
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
              <Avatar sx={{ width: 32, height: 32, backgroundColor: "#1A1A1A", fontSize: "0.75rem", fontWeight: 700 }}>
                N
              </Avatar>
              <Box sx={{ backgroundColor: "#fff", borderRadius: "18px 18px 18px 4px", px: 2, py: 1.5, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
                <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
                  {[0, 1, 2].map((i) => (
                    <Box
                      key={i}
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: "#4DA3FF",
                        animation: "pulse 1.2s ease-in-out infinite",
                        animationDelay: `${i * 0.2}s`,
                        "@keyframes pulse": {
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

        {/* Input area */}
        <Box
          sx={{
            px: { xs: 2, md: 4 },
            py: 2,
            backgroundColor: "#fff",
            borderTop: "1px solid rgba(0,0,0,0.07)",
            flexShrink: 0,
          }}
        >
          {messages.length > 0 && (
            <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap", mb: 1.5 }}>
              {SUGGESTED_PROMPTS.slice(0, 3).map((p) => (
                <Chip
                  key={p}
                  label={p}
                  size="small"
                  onClick={() => handleSend(p)}
                  clickable
                  sx={{
                    fontSize: "0.75rem",
                    backgroundColor: "#F5F0EB",
                    border: "1px solid rgba(0,0,0,0.08)",
                    "&:hover": { backgroundColor: "#4DA3FF", color: "#fff" },
                    transition: "all 0.15s",
                  }}
                />
              ))}
            </Box>
          )}
          <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-end" }}>
            <TextField
              multiline
              maxRows={5}
              fullWidth
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about models, use cases, pricing…"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  backgroundColor: "#F5F0EB",
                  "& fieldset": { borderColor: "rgba(0,0,0,0.1)" },
                  "&:hover fieldset": { borderColor: "rgba(0,0,0,0.2)" },
                  "&.Mui-focused fieldset": { borderColor: "#4DA3FF" },
                },
              }}
            />
            <IconButton
              onClick={() => handleSend(input)}
              disabled={!input.trim() || loading}
              sx={{
                backgroundColor: "#4DA3FF",
                color: "#fff",
                width: 48,
                height: 48,
                flexShrink: 0,
                "&:hover": { backgroundColor: "#2F86E6" },
                "&:disabled": { backgroundColor: "rgba(0,0,0,0.08)", color: "rgba(0,0,0,0.3)" },
              }}
            >
              <SendIcon sx={{ fontSize: "1.1rem" }} />
            </IconButton>
          </Box>
          <Typography sx={{ fontSize: "0.7rem", color: "#aaa", textAlign: "center", mt: 1 }}>
            NexusAI Chat — powered by your local model index
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

