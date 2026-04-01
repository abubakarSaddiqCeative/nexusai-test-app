"use client"

import { useState, useMemo, useCallback } from "react"
import {
  Box,
  Typography,
  TextField,
  Button,
  Chip,
  Checkbox,
  FormControlLabel,
  Slider,
  Dialog,
  DialogContent,
  IconButton,
  Divider,
  Tabs,
  Tab,
  Drawer,
  useMediaQuery,
  useTheme,
} from "@mui/material"
import SearchIcon from "@mui/icons-material/Search"
import CloseIcon from "@mui/icons-material/Close"
import FilterListIcon from "@mui/icons-material/FilterList"
import type { AIModel, AILab } from "@/types"

const CATEGORIES = ["All", "Language", "Code", "Vision", "Image Gen", "Audio", "Open Source", "Video Generation"]
const PROVIDERS = ["OpenAI", "Anthropic", "Google DeepMind", "Meta", "Mistral", "DeepSeek", "xAI", "Alibaba", "NVIDIA", "Moonshot", "Zhipu AI"]
const PRICING_MODELS = ["Pay-per-use", "Subscription", "Free tier", "Enterprise"]

interface MarketplacePageProps {
  models: AIModel[]
  labs: AILab[]
}

function SpeedBadge({ speed }: { speed?: string }) {
  if (!speed) return null
  const cfg: Record<string, { color: string; label: string }> = {
    Fastest: { color: "#F59E0B", label: "⚡ Fastest" },
    Fast: { color: "#22C55E", label: "● Fast" },
    Moderate: { color: "#F97316", label: "● Moderate" },
  }
  const c = cfg[speed] ?? { color: "#999", label: speed }
  return <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: c.color }}>{c.label}</Typography>
}

function ModelDetailModal({ model, open, onClose }: { model: AIModel | null; open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState(0)
  if (!model) return null
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3, maxHeight: "90vh" } }}>
      <DialogContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography sx={{ fontSize: "2.5rem" }}>{model.emoji ?? "🤖"}</Typography>
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: "1.25rem", color: "#1A1A1A" }}>{model.name}</Typography>
              <Typography sx={{ fontSize: "0.875rem", color: "#888" }}>by {model.provider} · {model.category} model</Typography>
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            {model.badge && (
              <Chip label={model.badge} size="small" sx={{ backgroundColor: model.badge === "Hot" ? "#FF4500" : model.badge === "New" ? "#2E7D32" : "#1565C0", color: "#fff", fontWeight: 700 }} />
            )}
            <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
          </Box>
        </Box>

        <Tabs value={tab} onChange={(_, v: number) => setTab(v)} sx={{ mb: 2, "& .MuiTab-root": { textTransform: "none", fontWeight: 600 }, "& .Mui-selected": { color: "#4DA3FF" }, "& .MuiTabs-indicator": { backgroundColor: "#4DA3FF" } }}>
          <Tab label="Overview" />
          <Tab label="Pricing" />
          <Tab label="Use Cases" />
        </Tabs>

        {tab === 0 && (
          <Box>
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, mb: 2 }}>
              <Box sx={{ backgroundColor: "#F5F0EB", borderRadius: 2, p: 2 }}>
                <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#888", mb: 1, textTransform: "uppercase" }}>Description</Typography>
                <Typography sx={{ fontSize: "0.875rem", color: "#333", lineHeight: 1.6 }}>{model.description}</Typography>
              </Box>
              <Box sx={{ backgroundColor: "#F5F0EB", borderRadius: 2, p: 2 }}>
                <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#888", mb: 1, textTransform: "uppercase" }}>Input / Output</Typography>
                {model.contextWindow && <Typography sx={{ fontSize: "0.8rem", color: "#333" }}><strong>Context:</strong> {(model.contextWindow / 1000).toFixed(0)}K tokens</Typography>}
                {model.multimodal !== undefined && <Typography sx={{ fontSize: "0.8rem", color: "#333", mt: 0.5 }}><strong>Multimodal:</strong> {model.multimodal ? "Yes" : "No"}</Typography>}
                <Box sx={{ mt: 0.5 }}><SpeedBadge speed={model.speed} /></Box>
              </Box>
            </Box>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#888", mb: 1, textTransform: "uppercase" }}>Use Cases</Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {model.useCases.map((uc) => (
                <Box key={uc} sx={{ backgroundColor: "#F5F0EB", borderRadius: 2, px: 2, py: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5 }}>
                  <Typography sx={{ fontSize: "1.25rem" }}>🎯</Typography>
                  <Typography sx={{ fontSize: "0.75rem", color: "#555", fontWeight: 500 }}>{uc}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {tab === 1 && (
          <Box>
            <Box sx={{ backgroundColor: "#F5F0EB", borderRadius: 2, p: 2.5, mb: 2 }}>
              <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#1A1A1A", mb: 1 }}>Pricing Model</Typography>
              <Typography sx={{ fontSize: "1.25rem", fontWeight: 800, color: "#4DA3FF" }}>{model.pricing.type}</Typography>
              {model.pricing.startingAt != null && (
                <Typography sx={{ fontSize: "0.875rem", color: "#555", mt: 0.5 }}>
                  Starting at ${model.pricing.startingAt} {model.pricing.unit ?? ""}
                </Typography>
              )}
            </Box>
            {model.inputPrice != null && (
              <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                <Box sx={{ backgroundColor: "#F5F0EB", borderRadius: 2, p: 2 }}>
                  <Typography sx={{ fontSize: "0.75rem", color: "#888", mb: 0.5 }}>INPUT PRICE</Typography>
                  <Typography sx={{ fontWeight: 700, color: "#4DA3FF" }}>${model.inputPrice}/1M tokens</Typography>
                </Box>
                <Box sx={{ backgroundColor: "#F5F0EB", borderRadius: 2, p: 2 }}>
                  <Typography sx={{ fontSize: "0.75rem", color: "#888", mb: 0.5 }}>OUTPUT PRICE</Typography>
                  <Typography sx={{ fontWeight: 700, color: "#4DA3FF" }}>${model.outputPrice}/1M tokens</Typography>
                </Box>
              </Box>
            )}
          </Box>
        )}

        {tab === 2 && (
          <Box>
            <Typography sx={{ fontSize: "0.875rem", color: "#555", mb: 2 }}>This model is optimised for:</Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {model.useCases.map((uc) => (
                <Box key={uc} sx={{ display: "flex", alignItems: "center", gap: 2, backgroundColor: "#F5F0EB", borderRadius: 2, p: 1.5 }}>
                  <Typography sx={{ fontSize: "1.5rem" }}>✅</Typography>
                  <Typography sx={{ fontSize: "0.875rem", fontWeight: 600, color: "#1A1A1A" }}>{uc}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  )
}

function ModelCard({ model, onClick }: { model: AIModel; onClick: () => void }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        backgroundColor: "#fff",
        borderRadius: 3,
        border: "1px solid rgba(0,0,0,0.07)",
        p: 2.5,
        cursor: "pointer",
        transition: "all 0.2s",
        "&:hover": { boxShadow: "0 4px 16px rgba(0,0,0,0.1)", transform: "translateY(-2px)" },
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Typography sx={{ fontSize: "1.75rem" }}>{model.emoji ?? "🤖"}</Typography>
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem", color: "#1A1A1A" }}>{model.name}</Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "#888" }}>{model.provider}</Typography>
          </Box>
        </Box>
        {model.badge && (
          <Chip label={model.badge} size="small" sx={{ backgroundColor: model.badge === "Hot" ? "#FF4500" : model.badge === "New" ? "#2E7D32" : "#1565C0", color: "#fff", fontWeight: 700, fontSize: "0.7rem", height: 22 }} />
        )}
      </Box>
      <Typography sx={{ fontSize: "0.8125rem", color: "#444", mb: 1.5, lineHeight: 1.5 }}>{model.description}</Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 2 }}>
        {model.tags.slice(0, 3).map((tag) => (
          <Chip key={tag} label={tag} size="small" sx={{ backgroundColor: "#F5F0EB", color: "#444", fontSize: "0.72rem", height: 22, border: "1px solid rgba(0,0,0,0.06)" }} />
        ))}
      </Box>
      <Divider sx={{ mb: 1.5 }} />
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Typography sx={{ color: "#F59E0B", fontWeight: 700, fontSize: "0.875rem" }}>{"★".repeat(Math.min(5, Math.round(model.rating)))}</Typography>
          <Typography sx={{ fontSize: "0.78rem", color: "#888" }}>{model.rating} ({model.reviewCount.toLocaleString()})</Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          {model.pricing.startingAt != null && (
            <Typography sx={{ fontSize: "0.78rem", color: "#888" }}>${model.pricing.startingAt}/{model.pricing.unit?.replace("per ", "") ?? "mo"}</Typography>
          )}
          {model.pricing.type === "Free" && !model.pricing.startingAt && (
            <Typography sx={{ fontSize: "0.78rem", color: "#22C55E", fontWeight: 700 }}>Free</Typography>
          )}
          <Button size="small" sx={{ color: "#4DA3FF", fontWeight: 700, fontSize: "0.78rem", p: 0, minWidth: 0 }}>
            How to Use →
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

export function MarketplacePage({ models, labs }: MarketplacePageProps) {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedLab, setSelectedLab] = useState("All Labs")
  const [selectedProviders, setSelectedProviders] = useState<string[]>(PROVIDERS)
  const [selectedPricing, setSelectedPricing] = useState<string[]>(["Pay-per-use", "Subscription"])
  const [minRating, setMinRating] = useState<"any" | "4+" | "4.5+">("any")
  const [selectedModel, setSelectedModel] = useState<AIModel | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)
  const theme = useTheme()
  const isMobileFilter = useMediaQuery(theme.breakpoints.down("lg"))

  const toggleProvider = useCallback((provider: string) => {
    setSelectedProviders((prev) =>
      prev.includes(provider) ? prev.filter((p) => p !== provider) : [...prev, provider]
    )
  }, [])

  const filteredModels = useMemo(() => {
    return models.filter((m) => {
      if (selectedCategory !== "All" && m.category !== selectedCategory) return false
      if (selectedLab !== "All Labs" && m.labId !== selectedLab) return false
      if (!selectedProviders.includes(m.provider)) return false
      if (search) {
        const q = search.toLowerCase()
        if (!m.name.toLowerCase().includes(q) && !m.description.toLowerCase().includes(q) && !m.provider.toLowerCase().includes(q)) return false
      }
      if (minRating === "4+" && m.rating < 4) return false
      if (minRating === "4.5+" && m.rating < 4.5) return false
      return true
    })
  }, [models, selectedCategory, selectedLab, selectedProviders, search, minRating])

  const openModal = useCallback((model: AIModel) => {
    setSelectedModel(model)
    setModalOpen(true)
  }, [])

  return (
    <Box sx={{ backgroundColor: "#F5F0EB", minHeight: "100vh" }}>
      {/* Top bar */}
      <Box sx={{ backgroundColor: "#fff", borderBottom: "1px solid rgba(0,0,0,0.08)", px: { xs: 2, md: 4 }, py: 1.5, position: "sticky", top: 64, zIndex: 100 }}>
        <Box sx={{ maxWidth: 1400, mx: "auto", display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
          <Typography sx={{ fontWeight: 700, fontSize: "1.125rem", color: "#1A1A1A", flexShrink: 0 }}>Model Marketplace</Typography>
          <Box sx={{ flex: 1, minWidth: 220, maxWidth: 400 }}>
            <TextField
              placeholder="Search models, capabilities…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              size="small"
              fullWidth
              InputProps={{ startAdornment: <SearchIcon sx={{ color: "#aaa", mr: 1, fontSize: 20 }} /> }}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 20, backgroundColor: "#F5F0EB" } }}
            />
          </Box>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                size="small"
                onClick={() => setSelectedCategory(cat)}
                variant={selectedCategory === cat ? "contained" : "outlined"}
                sx={{
                  borderRadius: 20,
                  fontSize: "0.8rem",
                  px: 2,
                  py: 0.5,
                  minWidth: 0,
                  borderColor: selectedCategory === cat ? "transparent" : "rgba(0,0,0,0.15)",
                  backgroundColor: selectedCategory === cat ? "#4DA3FF" : "transparent",
                  color: selectedCategory === cat ? "#fff" : "#555",
                  "&:hover": { backgroundColor: selectedCategory === cat ? "#2F86E6" : "rgba(0,0,0,0.04)" },
                }}
              >
                {cat}
              </Button>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Labs scroll bar */}
      <Box sx={{ backgroundColor: "#fff", borderBottom: "1px solid rgba(0,0,0,0.06)", px: { xs: 2, md: 4 }, py: 1 }}>
        <Box sx={{ maxWidth: 1400, mx: "auto", display: "flex", gap: 1, overflowX: "auto", pb: 0.5, alignItems: "center" }}>
          <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#888", flexShrink: 0, mr: 1 }}>AI LABS</Typography>
          <Button
            size="small"
            onClick={() => setSelectedLab("All Labs")}
            sx={{
              borderRadius: 20, fontSize: "0.8rem", px: 2, flexShrink: 0, whiteSpace: "nowrap",
              backgroundColor: selectedLab === "All Labs" ? "#4DA3FF" : "#F5F0EB",
              color: selectedLab === "All Labs" ? "#fff" : "#555",
              "&:hover": { backgroundColor: selectedLab === "All Labs" ? "#2F86E6" : "#EDE8E2" },
            }}
          >
            All Labs ({models.length})
          </Button>
          {labs.map((lab) => {
            const count = models.filter((m) => m.labId === lab.id).length
            if (!count) return null
            return (
              <Button
                key={lab.id}
                size="small"
                onClick={() => setSelectedLab(lab.id)}
                sx={{
                  borderRadius: 20, fontSize: "0.8rem", px: 2, flexShrink: 0, whiteSpace: "nowrap",
                  backgroundColor: selectedLab === lab.id ? "#4DA3FF" : "#F5F0EB",
                  color: selectedLab === lab.id ? "#fff" : "#555",
                  "&:hover": { backgroundColor: selectedLab === lab.id ? "#2F86E6" : "#EDE8E2" },
                }}
              >
                {lab.emoji} {lab.name} ({count})
              </Button>
            )
          })}
        </Box>
      </Box>

      {/* Mobile filter button */}
      {isMobileFilter && (
        <Box sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 3 }, pt: 2 }}>
          <Button
            startIcon={<FilterListIcon />}
            onClick={() => setFilterDrawerOpen(true)}
            variant="outlined"
            size="small"
            sx={{
              borderColor: "rgba(0,0,0,0.18)",
              color: "#555",
              borderRadius: 20,
              fontSize: "0.8rem",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Filters
          </Button>
        </Box>
      )}

      {/* Mobile filter Drawer */}
      <Drawer
        anchor="left"
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        PaperProps={{ sx: { width: { xs: "85vw", sm: 300 }, p: 3, backgroundColor: "#fff" } }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#1A1A1A" }}>Filters</Typography>
          <IconButton size="small" onClick={() => setFilterDrawerOpen(false)}><CloseIcon fontSize="small" /></IconButton>
        </Box>

        <Box sx={{ backgroundColor: "#fff", borderRadius: 2, p: 2, mb: 2, border: "1px solid rgba(77,163,255,0.28)" }}>
          <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#4DA3FF", mb: 0.75 }}>+ Need help choosing?</Typography>
          <Typography sx={{ fontSize: "0.75rem", color: "#666", lineHeight: 1.5 }}>Chat with our AI guide for a personalised recommendation in 60 seconds.</Typography>
        </Box>

        <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", mb: 1, letterSpacing: "0.05em" }}>PROVIDER</Typography>
        <Box sx={{ mb: 2 }}>
          {PROVIDERS.slice(0, 7).map((p) => (
            <FormControlLabel
              key={p}
              control={<Checkbox size="small" checked={selectedProviders.includes(p)} onChange={() => toggleProvider(p)} sx={{ "&.Mui-checked": { color: "#4DA3FF" }, py: 0.25 }} />}
              label={<Typography sx={{ fontSize: "0.8125rem", color: "#444" }}>{p}</Typography>}
              sx={{ display: "flex", mx: 0 }}
            />
          ))}
        </Box>

        <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", mb: 1, letterSpacing: "0.05em" }}>PRICING MODEL</Typography>
        <Box sx={{ mb: 2 }}>
          {PRICING_MODELS.map((p) => (
            <FormControlLabel
              key={p}
              control={<Checkbox size="small" checked={selectedPricing.includes(p)} onChange={() => setSelectedPricing((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p])} sx={{ "&.Mui-checked": { color: "#4DA3FF" }, py: 0.25 }} />}
              label={<Typography sx={{ fontSize: "0.8125rem", color: "#444" }}>{p}</Typography>}
              sx={{ display: "flex", mx: 0 }}
            />
          ))}
        </Box>

        <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", mb: 1, letterSpacing: "0.05em" }}>MIN RATING</Typography>
        <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap" }}>
          {(["any", "4+", "4.5+"] as const).map((r) => (
            <Button
              key={r}
              size="small"
              onClick={() => setMinRating(r)}
              sx={{
                borderRadius: 10, fontSize: "0.75rem", px: 1.5, py: 0.25, minWidth: 0,
                backgroundColor: minRating === r ? "#4DA3FF" : "#F5F0EB",
                color: minRating === r ? "#fff" : "#555",
                "&:hover": { backgroundColor: minRating === r ? "#2F86E6" : "#EDE8E2" },
              }}
            >
              {r === "any" ? "Any" : r === "4+" ? "4+ ⭐" : "4.5+ ⭐"}
            </Button>
          ))}
        </Box>

        <Button
          fullWidth
          variant="contained"
          onClick={() => setFilterDrawerOpen(false)}
          sx={{ mt: 3, backgroundColor: "#4DA3FF", borderRadius: 2, fontWeight: 700, textTransform: "none", "&:hover": { backgroundColor: "#2F86E6" } }}
        >
          Apply Filters
        </Button>
      </Drawer>

      {/* Main content */}
      <Box sx={{ maxWidth: 1400, mx: "auto", display: "flex", gap: 3, p: { xs: 2, md: 3 } }}>
        {/* Sidebar (desktop only) */}
        <Box sx={{ width: 200, flexShrink: 0, display: { xs: "none", lg: "block" } }}>
          {/* Helper card */}
          <Box sx={{ backgroundColor: "#fff", borderRadius: 2, p: 2, mb: 2, border: "1px solid rgba(77,163,255,0.28)" }}>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#4DA3FF", mb: 0.75 }}>+ Need help choosing?</Typography>
            <Typography sx={{ fontSize: "0.75rem", color: "#666", lineHeight: 1.5 }}>Chat with our AI guide for a personalised recommendation in 60 seconds.</Typography>
          </Box>

          {/* Provider */}
          <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", mb: 1, letterSpacing: "0.05em" }}>PROVIDER</Typography>
          <Box sx={{ mb: 2 }}>
            {PROVIDERS.slice(0, 7).map((p) => (
              <FormControlLabel
                key={p}
                control={<Checkbox size="small" checked={selectedProviders.includes(p)} onChange={() => toggleProvider(p)} sx={{ "&.Mui-checked": { color: "#4DA3FF" }, py: 0.25 }} />}
                label={<Typography sx={{ fontSize: "0.8125rem", color: "#444" }}>{p}</Typography>}
                sx={{ display: "flex", mx: 0 }}
              />
            ))}
          </Box>

          {/* Pricing */}
          <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", mb: 1, letterSpacing: "0.05em" }}>PRICING MODEL</Typography>
          <Box sx={{ mb: 2 }}>
            {PRICING_MODELS.map((p) => (
              <FormControlLabel
                key={p}
                control={<Checkbox size="small" checked={selectedPricing.includes(p)} onChange={() => setSelectedPricing((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p])} sx={{ "&.Mui-checked": { color: "#4DA3FF" }, py: 0.25 }} />}
                label={<Typography sx={{ fontSize: "0.8125rem", color: "#444" }}>{p}</Typography>}
                sx={{ display: "flex", mx: 0 }}
              />
            ))}
          </Box>

          {/* Rating */}
          <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", mb: 1, letterSpacing: "0.05em" }}>MIN RATING</Typography>
          <Box sx={{ display: "flex", gap: 0.75 }}>
            {(["any", "4+", "4.5+"] as const).map((r) => (
              <Button
                key={r}
                size="small"
                onClick={() => setMinRating(r)}
                sx={{
                  borderRadius: 10, fontSize: "0.75rem", px: 1.5, py: 0.25, minWidth: 0,
                  backgroundColor: minRating === r ? "#4DA3FF" : "#F5F0EB",
                  color: minRating === r ? "#fff" : "#555",
                  "&:hover": { backgroundColor: minRating === r ? "#2F86E6" : "#EDE8E2" },
                }}
              >
                {r === "any" ? "Any" : r === "4+" ? "4+ ⭐" : "4.5+ ⭐"}
              </Button>
            ))}
          </Box>
        </Box>

        {/* Grid */}
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontSize: "0.875rem", color: "#888", mb: 2 }}>
            {filteredModels.length} models found
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", xl: "repeat(4, 1fr)" },
              gap: 2.5,
            }}
          >
            {filteredModels.map((model) => (
              <ModelCard key={model.id} model={model} onClick={() => openModal(model)} />
            ))}
          </Box>
          {filteredModels.length === 0 && (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography sx={{ fontSize: "1rem", color: "#888" }}>No models found matching your filters.</Typography>
              <Button onClick={() => { setSearch(""); setSelectedCategory("All"); setSelectedLab("All Labs") }} sx={{ color: "#4DA3FF", mt: 1 }}>
                Clear filters
              </Button>
            </Box>
          )}
        </Box>
      </Box>

      <ModelDetailModal model={selectedModel} open={modalOpen} onClose={() => setModalOpen(false)} />
    </Box>
  )
}

