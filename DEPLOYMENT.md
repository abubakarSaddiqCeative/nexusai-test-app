# 🚀 Deployment Guide

This guide covers deploying NexusAI to production on various platforms.

---

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Code linted successfully
- [ ] Environment variables configured
- [ ] Database backup created
- [ ] No security vulnerabilities

---

## 🎯 Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend) ⭐ Recommended

#### Frontend on Vercel
```bash
# 1. Push code to GitHub
git push origin main

# 2. Go to vercel.com
# 3. Import repository
# 4. Set environment variables:
#    NEXT_PUBLIC_API_URL=https://nexusai-api.railway.app

# 5. Deploy!
```

#### Backend on Railway
```bash
# 1. Go to railway.app
# 2. Create new project
# 3. Connect GitHub repository
# 4. Add environment variables:
#    - MONGODB_URI (from MongoDB Atlas)
#    - JWT_SECRET
#    - JWT_EXPIRES_IN=7d
#    - NODE_ENV=production

# 5. Deploy!
```

---

### Option 2: Render (Full Stack)

#### Both Frontend & Backend
```bash
# Frontend
# - Build command: npm run build --prefix frontend
# - Start command: npm start --prefix frontend
# - NODE_ENV: production

# Backend
# - Build command: npm run build --prefix backend
# - Start command: npm start --prefix backend
# - Environment: production
```

---

### Option 3: Docker + Cloud Run / App Engine

#### Build Docker Images
```bash
# Frontend Dockerfile
# Use node:18-alpine as base
# COPY . .
# RUN npm install
# RUN npm run build
# CMD ["npm", "start"]

# Backend Dockerfile
# Similar setup with NestJS

# docker-compose.yml for local testing
```

---

## 🌐 Domain & DNS

### Steps
1. Buy domain (GoDaddy, Namecheap, etc.)
2. Point DNS to your hosting:
   - **Vercel:** Add CNAME record
   - **Railway:** Update DNS settings
3. Enable HTTPS (automatic with most platforms)

---

## 🗄️ Database Setup

### MongoDB Atlas
```bash
# 1. Go to mongodb.com/cloud
# 2. Create cluster
# 3. Create database user
# 4. Whitelist IP addresses
# 5. Copy connection string
# 6. Add to backend .env as MONGODB_URI
```

---

## ✅ Post-Deployment Verification

```bash
# Test Frontend
curl https://your-domain.com

# Test Backend API
curl https://your-api-domain.com/api/models

# Test Auth
curl -X POST https://your-api-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password"}'
```

---

## 🔒 Security Checklist

- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Secret keys rotated
- [ ] Database backups automated
- [ ] Rate limiting enabled
- [ ] Input validation active
- [ ] HTTPS redirects working

---

## 🚨 Rollback Procedure

### If deployment fails:

```bash
# Frontend (Vercel)
# Go to Deployments → Select previous version → Promote to Production

# Backend (Railway)
# Go to Deployments → Rollback to previous version

# Or manual rollback:
git revert HEAD
git push origin main
```

---

## 📊 Monitoring

### Setup monitoring for:
- Uptime (UptimeRobot)
- Error tracking (Sentry)
- Performance (Google Analytics)
- API logs (Logtail, Datadog)

---

## 🆘 Troubleshooting

### Frontend issues:
- Check build logs on Vercel
- Verify API_URL environment variable
- Clear browser cache

### Backend issues:
- Check MongoDB connection string
- Verify JWT_SECRET is set
- Check server logs on Railway/Render

---

## 📞 Support

Need help? Check:
- Documentation: README.md
- Issues: GitHub Issues
- Status: StatusPage
