"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Box, Typography, TextField, Button, Alert, Link } from "@mui/material"
import { api } from "@/lib/api"
import { saveAuth } from "@/lib/auth"

export default function SignUpPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const result = await api.register({ name, email, password })
      saveAuth(result.token, result.user)
      router.push("/")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#F5F0EB", display: "flex", alignItems: "center", justifyContent: "center", px: 2 }}>
      <Box sx={{ width: "100%", maxWidth: 420 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box component="a" href="/" sx={{ display: "inline-flex", alignItems: "center", gap: 1, textDecoration: "none" }}>
            <Box sx={{ width: 40, height: 40, backgroundColor: "#4DA3FF", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: "1.125rem" }}>N</Box>
            <Typography sx={{ fontWeight: 800, fontSize: "1.25rem", color: "#1A1A1A" }}>NexusAI</Typography>
          </Box>
        </Box>

        <Box sx={{ backgroundColor: "#fff", borderRadius: 3, p: 4, boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}>
          <Typography sx={{ fontSize: "1.5rem", fontWeight: 800, color: "#1A1A1A", mb: 0.5 }}>Create account</Typography>
          <Typography sx={{ fontSize: "0.875rem", color: "#666", mb: 3 }}>
            Join 82K+ builders exploring AI models.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField label="Full name" value={name} onChange={(e) => setName(e.target.value)} required fullWidth inputProps={{ minLength: 2 }} sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth inputProps={{ minLength: 8 }} helperText="Minimum 8 characters" sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{ backgroundColor: "#4DA3FF", py: 1.5, fontSize: "1rem", fontWeight: 700, "&:hover": { backgroundColor: "#2F86E6" } }}
            >
              {loading ? "Creating account…" : "Get started free →"}
            </Button>
          </Box>

          <Typography sx={{ textAlign: "center", mt: 3, fontSize: "0.875rem", color: "#666" }}>
            Already have an account?{" "}
            <Link href="/signin" sx={{ color: "#4DA3FF", fontWeight: 700, textDecoration: "none" }}>
              Sign in
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

