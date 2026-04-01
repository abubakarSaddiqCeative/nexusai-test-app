"use client"

import { ThemeProvider } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import theme from "@/theme"
// import { LanguageProvider } from "@/context/LanguageContext"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* <LanguageProvider>{children}</LanguageProvider> */}
      {children}
    </ThemeProvider>
  )
}
