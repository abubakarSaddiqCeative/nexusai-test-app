# Skill: Material UI v5

## Setup (providers.tsx)
```typescript
'use client'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { theme } from '@/theme'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
```

## Custom Theme (theme/index.ts)
```typescript
import { createTheme } from '@mui/material/styles'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const theme = createTheme({
  palette: {
    primary: { main: '#C45C26' },
    background: { default: '#F5F0EB', paper: '#FFFFFF' },
    text: { primary: '#1A1A1A', secondary: '#666666' },
  },
  typography: {
    fontFamily: inter.style.fontFamily,
    h1: { fontSize: '4rem', fontWeight: 800, lineHeight: 1.1 },
    h2: { fontSize: '2rem', fontWeight: 700 },
    h3: { fontSize: '1.25rem', fontWeight: 600 },
    body1: { fontSize: '0.9375rem' },
    body2: { fontSize: '0.8125rem' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
            transform: 'translateY(-2px)',
          },
          transition: 'all 0.2s ease',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600, borderRadius: 8 },
        containedPrimary: {
          background: '#C45C26',
          '&:hover': { background: '#A84E20' },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6, fontWeight: 500 },
      },
    },
  },
})
```

## Common Patterns
```typescript
// Responsive Grid
<Grid container spacing={3}>
  <Grid item xs={12} sm={6} md={4}> ... </Grid>
</Grid>

// sx prop for custom styles
<Box sx={{
  bgcolor: 'background.paper',
  borderRadius: 2,
  p: 3,
  border: '1px solid',
  borderColor: 'divider'
}}>

// Stack for flex layout
<Stack direction="row" spacing={1} alignItems="center">

// Typography variants
<Typography variant="h2" gutterBottom>
<Typography variant="body2" color="text.secondary">
```

## Modal (Dialog)
```typescript
<Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
  <DialogTitle>
    Model Name
    <IconButton onClick={handleClose} sx={{ position: 'absolute', right: 8, top: 8 }}>
      <CloseIcon />
    </IconButton>
  </DialogTitle>
  <DialogContent dividers>
    <Tabs value={tabValue} onChange={handleTabChange}>
      <Tab label="Overview" />
      <Tab label="Pricing" />
    </Tabs>
  </DialogContent>
</Dialog>
```

## NEVER DO
- No `style={{ }}` inline styles
- No Tailwind classes
- No hardcoded hex colors outside theme
- Always use `theme.spacing()` or MUI spacing numbers