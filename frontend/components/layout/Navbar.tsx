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
} from "@mui/material"
import MenuIcon from "@mui/icons-material/Menu"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import { usePathname } from "next/navigation"
import { getCurrentUser, logout } from "@/lib/auth"
import type { AuthUser } from "@/types"

const navLinks = [
  { label: "Chat Hub", href: "/chat" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Agents", href: "/agents" },
  { label: "Discover New", href: "/discover" },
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
              backgroundColor: "#4DA3FF",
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
            {navLinks.map((link) => (
              <Button
                key={link.label}
                component="a"
                href={link.href}
                sx={{
                  color: pathname === link.href ? "#4DA3FF" : "#555",
                  fontWeight: pathname === link.href ? 600 : 400,
                  fontSize: "0.9rem",
                  px: 1.5,
                  borderBottom: pathname === link.href ? "2px solid #4DA3FF" : "2px solid transparent",
                  borderRadius: 0,
                  "&:hover": { color: "#1A1A1A", backgroundColor: "transparent" },
                }}
              >
                {link.label}
              </Button>
            ))}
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
                  sx={{ backgroundColor: "#4DA3FF", "&:hover": { backgroundColor: "#2F86E6" }, px: 2.5 }}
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
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }}>
          <List>
            {navLinks.map((link) => (
              <ListItemButton key={link.label} component="a" href={link.href} onClick={() => setDrawerOpen(false)}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
            <Divider sx={{ my: 1 }} />
            {user ? (
              <ListItemButton onClick={handleLogout}>
                <ListItemText primary="Sign out" sx={{ color: "#4DA3FF" }} />
              </ListItemButton>
            ) : (
              <>
                <ListItemButton component="a" href="/signin">
                  <ListItemText primary="Sign in" />
                </ListItemButton>
                <ListItemButton component="a" href="/signup">
                  <ListItemText primary="Try free →" sx={{ color: "#4DA3FF", fontWeight: 600 }} />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}

