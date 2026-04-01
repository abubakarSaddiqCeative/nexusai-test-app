# 🤝 Contributing to NexusAI

Thanks for your interest in contributing! This guide will help you get started.

---

## 📋 Before You Start

1. Read [README.md](./README.md)
2. Check [Coding Rules](./.claude/rules/coding-rules.md)
3. Check [Design Rules](./.claude/rules/design-rules.md)

---

## 🔧 Setup Development Environment

```bash
# 1. Fork repository on GitHub
# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/nexusAI-test.git
cd nexusAI-test

# 3. Add upstream
git remote add upstream https://github.com/ORIGINAL_OWNER/nexusAI-test.git

# 4. Install dependencies
npm install
npm install --workspace=frontend
npm install --workspace=backend

# 5. Create feature branch
git checkout -b feature/your-feature-name
```

---

## 📝 Commit Message Format

```
type(scope): description

// Example:
feat(marketplace): add model comparison feature
fix(auth): handle duplicate email validation
style(homepage): update hero section colors
data(models): add 10 new AI models
```

**Types:**
- `feat` — New feature
- `fix` — Bug fix
- `style` — UI/Design change
- `refactor` — Code restructure
- `data` — JSON data changes
- `auth` — Auth-related changes
- `docs` — Documentation
- `chore` — Maintenance

---

## 🎯 Making Changes

### Frontend
```bash
cd frontend

# Create component
# Follow: components/[section]/ComponentName.tsx

# Run linter
npm run lint

# Test build
npm run build
```

### Backend
```bash
cd backend

# Create module/controller
# Follow: src/[feature]/[file].ts

# Run linter
npm run lint

# Test build
npm run build
```

---

## ✅ Code Style

### TypeScript Rules
```typescript
// ✅ DO
interface CardProps {
  title: string
  onClick: () => void
}

export function Card({ title, onClick }: CardProps) {
  return <div onClick={onClick}>{title}</div>
}

// ❌ DON'T
export function Card(props: any) {
  return <div>...</div>
}
```

### Naming Conventions
- Components: `PascalCase` (ModelCard.tsx)
- Functions: `camelCase` (filterModels.ts)
- Constants: `UPPER_CASE` (MAX_ITEMS)
- Types: `PascalCase` (CardProps)

---

## 🧪 Testing

```bash
# Frontend
cd frontend && npm run lint

# Backend
cd backend && npm run lint
```

---

## 🚀 Submitting Changes

### 1. Push to Your Fork
```bash
git add .
git commit -m "feat(scope): description"
git push origin feature/your-feature-name
```

### 2. Create Pull Request
- Go to GitHub
- Click "New Pull Request"
- Fill PR template with:
  - Clear description
  - Related issues
  - Changes made

### 3. PR Description Template
```markdown
## Description
Brief description of changes

## Type
- [ ] Bug fix
- [ ] New feature
- [ ] Design change
- [ ] Documentation

## Related Issues
Fixes #123

## Testing
- [ ] Tested locally
- [ ] No console errors
- [ ] Responsive design checked

## Screenshots (if applicable)
[Add screenshots]
```

---

## 📊 PR Checklist

- [ ] Code follows project style
- [ ] No `any` types in TypeScript
- [ ] All imports are correct
- [ ] ESLint passes: `npm run lint`
- [ ] Build works: `npm run build`
- [ ] No console errors/warnings
- [ ] Responsive design tested
- [ ] Mobile screenshots included (if UI change)

---

## 🔄 Keeping Your Fork Updated

```bash
# Fetch upstream
git fetch upstream

# Rebase your branch
git rebase upstream/main

# Force push
git push origin feature-name --force
```

---

## ❌ Don't Commit

```
.env.local
.env
node_modules/
.next/
dist/
*.log
.DS_Store
```

---

## 💡 Ideas for Contributing

### Easy Contributions
- [ ] Fix typos in README
- [ ] Improve documentation
- [ ] Add comments to code
- [ ] Improve error messages

### Medium Contributions
- [ ] Add new AI models to data
- [ ] Create new filter options
- [ ] Improve UI components
- [ ] Add translations

### Advanced Contributions
- [ ] Add new features
- [ ] Optimize performance
- [ ] Add authentication features
- [ ] Improve API endpoints

---

## 🆘 Need Help?

- 💬 GitHub Discussions
- 🐛 GitHub Issues
- 📧 Email: support@nexusai.dev

---

## 📜 License

By contributing, you agree your contributions are licensed under the MIT License.

---

**Thank you for contributing to NexusAI! 🚀**
