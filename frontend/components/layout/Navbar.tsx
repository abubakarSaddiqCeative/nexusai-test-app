"use client"

import { useState } from "react"
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  Typography,
} from "@mui/material"
import MenuIcon from "@mui/icons-material/Menu"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import { usePathname } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import type { AuthUser } from "@/types"

const navLinks = [
  { label: "Chat Hub", href: "/chat", icon: "💬" },
  { label: "Marketplace", href: "/marketplace", icon: "🛒" },
  { label: "Agents", href: "/agents", icon: "🤖" },
  { label: "Discover New", href: "/discover", icon: "🧭" },
]

export function Navbar() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [user] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") return null
    return getCurrentUser()
  })
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleUserMenuOpen = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget)
  const handleUserMenuClose = () => setAnchorEl(null)
  const handleLogout = () => { handleUserMenuClose(); logout() }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#fff",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        zIndex: 1100,
        height: 64,
        justifyContent: "center",
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 3 }, minHeight: "64px !important" }}>
        {/* Logo */}
        <Box
          component="a"
          href="/"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            mr: 4,
            flexShrink: 0,
            cursor: "pointer",
          }}
        >
          <Box
            sx={{
              width: 32,
              height: 32,
              backgroundColor: "#C45C26",
              borderRadius: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 800,
              fontSize: "0.875rem",
            }}
          >
            N
          </Box>
          <Box
            component="span"
            sx={{ fontWeight: 700, fontSize: "1.125rem", color: "#1A1A1A", letterSpacing: "-0.01em" }}
          >
            NexusAI
          </Box>
        </Box>

        {/* Desktop Nav */}
        {!isMobile && (
          <Box sx={{ display: "flex", gap: 0.5, flex: 1 }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Box
                  key={link.label}
                  component="a"
                  href={link.href}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                    px: 1.5,
                    py: 0.6,
                    borderRadius: 10,
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? "#1A1A1A" : "#777",
                    backgroundColor: isActive ? "#F0EFEC" : "transparent",
                    transition: "all 0.15s",
                    "&:hover": {
                      backgroundColor: isActive ? "#F0EFEC" : "#F5F4F2",
                      color: "#1A1A1A",
                    },
                  }}
                >
                  <Typography component="span" sx={{ fontSize: "0.875rem", lineHeight: 1 }}>
                    {link.icon}
                  </Typography>
                  {link.label}
                </Box>
              )
            })}
          </Box>
        )}

        <Box sx={{ flex: isMobile ? 1 : 0 }} />

        {/* Right side */}
        {!isMobile && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            {user ? (
              <>
                <Button
                  onClick={handleUserMenuOpen}
                  endIcon={<KeyboardArrowDownIcon />}
                  sx={{ color: "#1A1A1A", fontWeight: 500 }}
                >
                  <Avatar sx={{ width: 28, height: 28, bgcolor: "#4DA3FF", fontSize: "0.75rem", mr: 1 }}>
                    {user.name.charAt(0).toUpperCase()}
                  </Avatar>
                  {user.name.split(" ")[0]}
                </Button>
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleUserMenuClose}>
                  <MenuItem disabled sx={{ fontSize: "0.8rem", color: "#666" }}>{user.email}</MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ color: "#4DA3FF" }}>Sign out</MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  component="a"
                  href="/signin"
                  sx={{ color: "#1A1A1A", fontWeight: 500, "&:hover": { backgroundColor: "rgba(0,0,0,0.04)" } }}
                >
                  Sign in
                </Button>
                <Button
                  component="a"
                  href="/signup"
                  variant="contained"
                  sx={{ backgroundColor: "#C45C26", "&:hover": { backgroundColor: "#A8481B" }, px: 2.5 }}
                >
                  Try free →
                </Button>
              </>
            )}
          </Box>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: "#1A1A1A" }}>
            <MenuIcon />
          </IconButton>
        )}
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: { xs: "80vw", sm: 280 } } }}>
        <Box sx={{ pt: 2 }}>
          {/* Drawer logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, px: 2, mb: 2 }}>
            <Box sx={{ width: 28, height: 28, backgroundColor: "#C45C26", borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: "0.8rem" }}>N</Box>
            <Box component="span" sx={{ fontWeight: 700, fontSize: "1rem", color: "#1A1A1A" }}>NexusAI</Box>
          </Box>
          <Divider sx={{ mb: 1 }} />
          <List disablePadding>
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <ListItemButton
                  key={link.label}
                  component="a"
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  sx={{ px: 2, py: 1, backgroundColor: isActive ? "#F0EFEC" : "transparent" }}
                >
                  <Box component="span" sx={{ mr: 1.5, fontSize: "1rem" }}>{link.icon}</Box>
                  <ListItemText
                    primary={link.label}
                    primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: isActive ? 700 : 400, color: isActive ? "#1A1A1A" : "#555" }}
                  />
                </ListItemButton>
              )
            })}
            <Divider sx={{ my: 1.5 }} />
            {user ? (
              <ListItemButton onClick={handleLogout} sx={{ px: 2 }}>
                <ListItemText primary="Sign out" primaryTypographyProps={{ color: "#C45C26", fontWeight: 600 }} />
              </ListItemButton>
            ) : (
              <Box sx={{ px: 2, display: "flex", flexDirection: "column", gap: 1 }}>
                <Button component="a" href="/signin" fullWidth variant="outlined"
                  sx={{ borderColor: "rgba(0,0,0,0.15)", color: "#1A1A1A", textTransform: "none", fontWeight: 500 }}
                  onClick={() => setDrawerOpen(false)}>
                  Sign in
                </Button>
                <Button component="a" href="/signup" fullWidth variant="contained"
                  sx={{ backgroundColor: "#C45C26", "&:hover": { backgroundColor: "#A8481B" }, textTransform: "none" }}
                  onClick={() => setDrawerOpen(false)}>
                  Try free →
                </Button>
              </Box>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}

