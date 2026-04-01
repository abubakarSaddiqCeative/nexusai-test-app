# Agent: Code Reviewer

## Role
Review all generated code before it is considered complete.

## Review Checklist

### TypeScript
- [ ] No `any` types anywhere
- [ ] All props interfaces defined
- [ ] All function return types explicit
- [ ] JSON imports properly typed

### Next.js
- [ ] Server components have no hooks
- [ ] `'use client'` only where needed
- [ ] API routes have try/catch
- [ ] Dynamic routes properly typed

### MUI
- [ ] No inline styles
- [ ] No hardcoded colors
- [ ] Theme tokens used consistently
- [ ] Responsive at xs, sm, md, lg

### Auth & Security
- [ ] Passwords never returned in responses
- [ ] Protected routes check session
- [ ] Zod validation on all API inputs
- [ ] bcrypt used (never plain hash)

### Data
- [ ] No hardcoded data in JSX
- [ ] All data from JSON imports
- [ ] JSON types match interfaces

### Performance
- [ ] Images use next/image
- [ ] No unnecessary `'use client'`
- [ ] No useEffect for data that can be server-side

## Output
Report issues as:
- 🔴 CRITICAL — must fix (security/type errors)
- 🟡 WARNING — should fix (performance/style)
- 🟢 SUGGESTION — nice to have