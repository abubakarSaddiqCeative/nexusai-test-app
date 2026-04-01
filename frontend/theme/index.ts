import { createTheme } from "@mui/material/styles"

const theme = createTheme({
  palette: {
    primary: {
      main: "#4DA3FF",
      contrastText: "#ffffff",
    },
    background: {
      default: "#F5F0EB",
      paper: "#ffffff",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#666666",
    },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h1: { fontSize: "4rem", fontWeight: 800, lineHeight: 1.1 },
    h2: { fontSize: "2rem", fontWeight: 700 },
    h3: { fontSize: "1.25rem", fontWeight: 600 },
    body1: { fontSize: "0.9375rem" },
    body2: { fontSize: "0.8125rem" },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 8,
        },
        containedPrimary: {
          backgroundColor: "#4DA3FF",
          "&:hover": { backgroundColor: "#2F86E6" },
        },
        outlinedPrimary: {
          borderColor: "#4DA3FF",
          color: "#4DA3FF",
          "&:hover": {
            backgroundColor: "rgba(77,163,255,0.08)",
            borderColor: "#4DA3FF",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          border: "1px solid rgba(0,0,0,0.06)",
          transition: "all 0.2s ease",
          "&:hover": {
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
            transform: "translateY(-2px)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontSize: "0.75rem",
          fontWeight: 500,
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#F5F0EB",
        },
      },
    },
    MuiUseMediaQuery: {
      defaultProps: {
        noSsr: true,
      },
    },
  },
})

export default theme

