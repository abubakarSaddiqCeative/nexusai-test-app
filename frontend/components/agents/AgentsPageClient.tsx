"use client"

import { Box, Typography, Button } from "@mui/material"
import type { AgentTemplate } from "@/types"

interface AgentsPageClientProps {
  agents: AgentTemplate[]
}

export function AgentsPageClient({ agents }: AgentsPageClientProps) {
  return (
    <Box sx={{ backgroundColor: "#F5F0EB", minHeight: "100vh", display: "flex", flexDirection: { xs: "column", md: "row" } }}>
      {/* Left panel */}
      <Box sx={{ width: { xs: "100%", md: 380 }, flexShrink: 0, backgroundColor: "#F5F0EB", p: { xs: 3, md: 4 }, borderRight: { md: "1px solid rgba(0,0,0,0.08)" }, borderBottom: { xs: "1px solid rgba(0,0,0,0.08)", md: "none" } }}>
        <Typography sx={{ fontSize: "1.5rem", fontWeight: 800, color: "#1A1A1A", mb: 1 }}>Agent Builder</Typography>
        <Typography sx={{ fontSize: "0.9rem", color: "#666", mb: 4 }}>
          Create powerful AI agents using any model. Pick a template or start from scratch.
        </Typography>
        <Button
          variant="contained"
          sx={{ backgroundColor: "#4DA3FF", borderRadius: 2, px: 3, py: 1.25, fontWeight: 700, "&:hover": { backgroundColor: "#2F86E6" } }}
        >
          + New Agent
        </Button>
      </Box>

      {/* Center canvas */}
      <Box sx={{ flex: 1, display: { xs: "none", md: "flex" }, alignItems: "center", justifyContent: "center", backgroundColor: "#EEEAE4" }}>
        <Box sx={{ textAlign: "center", backgroundColor: "#fff", borderRadius: 3, p: 4, maxWidth: 400, border: "1px solid rgba(0,0,0,0.08)" }}>
          <Typography sx={{ fontSize: "1.25rem", fontWeight: 700, color: "#1A1A1A", mb: 1 }}>
            ✦ Not sure where to start?
          </Typography>
          <Typography sx={{ fontSize: "0.875rem", color: "#666", mb: 2 }}>
            Chat with our AI guide — describe what you want your agent to do and get a personalised setup plan.
          </Typography>
          <Button variant="outlined" sx={{ borderColor: "#1A1A1A", color: "#1A1A1A", borderRadius: 20, fontWeight: 600 }}>
            Ask the Hub →
          </Button>
        </Box>
      </Box>

      {/* Right panel - Templates */}
      <Box sx={{ width: { xs: "100%", md: 380 }, flexShrink: 0, p: 3, backgroundColor: "#fff", borderLeft: { md: "1px solid rgba(0,0,0,0.08)" }, overflowY: "auto" }}>
        <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#888", letterSpacing: "0.08em", mb: 2 }}>
          AGENT TEMPLATES
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {agents.map((agent) => (
            <Box
              key={agent.id}
              sx={{
                backgroundColor: "#fff",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: 3,
                p: 2.5,
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transform: "translateY(-1px)" },
              }}
            >
              <Typography sx={{ fontSize: "1.5rem", mb: 1 }}>{agent.emoji ?? "🤖"}</Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem", color: "#1A1A1A", mb: 0.75 }}>
                {agent.name}
              </Typography>
              <Typography sx={{ fontSize: "0.8125rem", color: "#666", lineHeight: 1.5, mb: 1.5 }}>
                {agent.description}
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 1.5 }}>
                {agent.tags.map((tag) => (
                  <Box
                    key={tag}
                    sx={{ backgroundColor: "#F5F0EB", borderRadius: 1, px: 1, py: 0.25, fontSize: "0.75rem", color: "#555", fontWeight: 500 }}
                  >
                    {tag}
                  </Box>
                ))}
              </Box>
              <Button sx={{ color: "#4DA3FF", fontWeight: 700, fontSize: "0.8125rem", p: 0 }}>
                Use template →
              </Button>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

