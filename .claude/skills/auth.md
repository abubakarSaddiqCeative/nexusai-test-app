# Skill: Auth — NestJS JWT + Frontend Integration

## Backend (NestJS)

### Packages
```bash
npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcryptjs
npm install --save-dev @types/passport-jwt @types/bcryptjs
```

### JWT Strategy (`src/auth/strategies/jwt.strategy.ts`)
```typescript
import { Injectable } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET!,
    })
  }

  async validate(payload: { sub: string; email: string; name: string }) {
    return { userId: payload.sub, email: payload.email, name: payload.name }
  }
}
```

### JWT Auth Guard (`src/auth/guards/jwt-auth.guard.ts`)
```typescript
import { Injectable } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

### Auth Module (`src/auth/auth.module.ts`)
```typescript
import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import { AuthService } from './auth.service'
import { AuthController } from './auth.controller'
import { JwtStrategy } from './strategies/jwt.strategy'
import { UsersModule } from '../users/users.module'

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN ?? '7d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}
```

### Auth Service (`src/auth/auth.service.ts`)
```typescript
import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { UsersService } from '../users/users.service'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'
import * as bcrypt from 'bcryptjs'

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.usersService.findByEmail(dto.email)
    if (exists) throw new ConflictException('Email already registered')

    const hashedPassword = await bcrypt.hash(dto.password, 12)
    const user = await this.usersService.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
    })

    const token = this.jwtService.sign({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
    })

    return { token, user: { id: user._id.toString(), name: user.name, email: user.email } }
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmailWithPassword(dto.email)
    if (!user) throw new UnauthorizedException('Invalid credentials')

    const valid = await bcrypt.compare(dto.password, user.password)
    if (!valid) throw new UnauthorizedException('Invalid credentials')

    const token = this.jwtService.sign({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
    })

    return { token, user: { id: user._id.toString(), name: user.name, email: user.email } }
  }
}
```

### Auth Controller (`src/auth/auth.controller.ts`)
```typescript
import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common'
import { AuthService } from './auth.service'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'
import { JwtAuthGuard } from './guards/jwt-auth.guard'

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto)
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto)
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  me(@Request() req: { user: { userId: string; email: string; name: string } }) {
    return req.user
  }
}
```

---

## Frontend (Next.js) — Token Management

### API client (`/frontend/lib/api.ts`)
```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('nexusai_token')
}

function setToken(token: string): void {
  localStorage.setItem('nexusai_token', token)
}

function removeToken(): void {
  localStorage.removeItem('nexusai_token')
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(err.message ?? 'Request failed')
  }

  return res.json() as Promise<T>
}

export const api = {
  // Auth
  register: (data: { name: string; email: string; password: string }) =>
    apiFetch<{ token: string; user: { id: string; name: string; email: string } }>(
      '/auth/register',
      { method: 'POST', body: JSON.stringify(data) }
    ),

  login: (data: { email: string; password: string }) =>
    apiFetch<{ token: string; user: { id: string; name: string; email: string } }>(
      '/auth/login',
      { method: 'POST', body: JSON.stringify(data) }
    ),

  me: () =>
    apiFetch<{ userId: string; email: string; name: string }>('/auth/me'),

  // Data
  getModels: (params?: { lab?: string; category?: string; search?: string }) => {
    const q = new URLSearchParams(params as Record<string, string>).toString()
    return apiFetch<AIModel[]>(`/api/models${q ? `?${q}` : ''}`)
  },

  getLabs: () => apiFetch<AILab[]>('/api/labs'),
  getAgents: () => apiFetch<AgentTemplate[]>('/api/agents'),
  getResearch: () => apiFetch<ResearchArticle[]>('/api/research'),
  getComparison: () => apiFetch<ComparisonRow[]>('/api/comparison'),
  getUseCases: () => apiFetch<UseCase[]>('/api/use-cases'),

  // Token helpers
  setToken,
  removeToken,
  getToken,
}
```

### Usage in components
```typescript
'use client'
import { api } from '@/lib/api'

// Register
const result = await api.register({ name, email, password })
api.setToken(result.token)
// store user in state/context

// Login
const result = await api.login({ email, password })
api.setToken(result.token)

// Logout
api.removeToken()

// Fetch data (no auth needed)
const models = await api.getModels({ category: 'Language' })
```
