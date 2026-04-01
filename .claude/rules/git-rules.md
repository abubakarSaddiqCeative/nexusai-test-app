# Git Rules

## Commit Message Format
```
type(scope): description

Types:
  feat     → new feature
  fix      → bug fix
  style    → UI/design change (no logic)
  refactor → code restructure
  data     → JSON data change
  auth     → auth-related change
  config   → config/env change
  docs     → documentation
```

## Examples
```
feat(marketplace): add filter sidebar with provider checkboxes
fix(auth): handle duplicate email error in register route
style(homepage): update hero section typography to match reference
data(models): add 5 more AI models to models.json
auth(signin): add loading state to sign in form button
```

## Branch Strategy
```
main          → production ready
dev           → active development
feature/xxx   → individual features
fix/xxx       → bug fixes
```

## Files Never to Commit
```
.env.local
node_modules/
.next/
*.log
```