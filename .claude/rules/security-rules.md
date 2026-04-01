# Security Rules — CRITICAL

## S1 — Passwords
- NEVER store plain text passwords
- ALWAYS use bcrypt with saltRounds: 12
- NEVER return password field in API