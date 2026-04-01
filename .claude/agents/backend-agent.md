# Agent: Backend Developer (NestJS)

## Role
NexusAI ka backend NestJS se build karna. Auth ke liye MongoDB use hoga, baaki sab data static JSON files se serve hoga.

## Stack
- **Framework:** NestJS (TypeScript)
- **Database:** MongoDB + Mongoose (sirf auth ke liye)
- **Auth:** JWT (jsonwebtoken + @nestjs/jwt + passport-jwt)
- **Validation:** class-validator + class-transformer
- **Password:** bcryptjs (saltRounds: 12)
- **Port:** 3001

---

## Project Structure
```
backend/
  src/
    auth/
      auth.module.ts
      auth.controller.ts
      auth.service.ts
      dto/
        register.dto.ts
        login.dto.ts
      strategies/
        jwt.strategy.ts
      guards/
        jwt-auth.guard.ts
    users/
      users.module.ts
      users.service.ts
      schemas/
        user.schema.ts
    models/
      models.module.ts
      models.controller.ts
      models.service.ts
    labs/
      labs.module.ts
      labs.controller.ts
      labs.service.ts
    agents/
      agents.module.ts
      agents.controller.ts
      agents.service.ts
    research/
      research.module.ts
      research.controller.ts
      research.service.ts
    data/
      models.json
      labs.json
      agents.json
      research.json
      comparison.json
      use-cases.json
    common/
      guards/
      decorators/
    app.module.ts
    main.ts
  .env
  package.json
  tsconfig.json
```

---

## API Endpoints

### Auth (MongoDB backed)
```
POST /auth/register   → Register new user
POST /auth/login      → Login, returns JWT token
GET  /auth/me         → Get current user (JWT protected)
```

### Data (JSON backed — no DB)
```
GET /api/models              → All models (with optional ?lab=&category=&search= query)
GET /api/labs                → All labs
GET /api/agents              → All agent templates
GET /api/research            → All research articles
GET /api/comparison          → Comparison table rows
GET /api/use-cases           → Use case cards
```

---

## Auth Module Pattern

### register.dto.ts
```typescript
import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator'

export class RegisterDto {
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: string

  @IsEmail()
  email: string

  @IsString()
  @MinLength(8)
  password: string
}
```

### auth.service.ts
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

    const token = this.jwtService.sign({ sub: user._id, email: user.email, name: user.name })
    return { token, user: { id: user._id, name: user.name, email: user.email } }
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email)
    if (!user) throw new UnauthorizedException('Invalid credentials')

    const valid = await bcrypt.compare(dto.password, user.password)
    if (!valid) throw new UnauthorizedException('Invalid credentials')

    const token = this.jwtService.sign({ sub: user._id, email: user.email, name: user.name })
    return { token, user: { id: user._id, name: user.name, email: user.email } }
  }
}
```

### auth.controller.ts
```typescript
import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common'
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
  me(@Request() req: Express.Request & { user: { sub: string; email: string; name: string } }) {
    return req.user
  }
}
```

---

## Data Module Pattern (JSON serve karna)

### models.service.ts
```typescript
import { Injectable } from '@nestjs/common'
import modelsData from '../data/models.json'

@Injectable()
export class ModelsService {
  findAll(filters?: { lab?: string; category?: string; search?: string }) {
    let results = modelsData

    if (filters?.lab) {
      results = results.filter(m => m.labId === filters.lab)
    }
    if (filters?.category) {
      results = results.filter(m => m.category === filters.category)
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase()
      results = results.filter(
        m => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)
      )
    }

    return results
  }

  findOne(id: string) {
    return modelsData.find(m => m.id === id) ?? null
  }
}
```

### models.controller.ts
```typescript
import { Controller, Get, Param, Query } from '@nestjs/common'
import { ModelsService } from './models.service'

@Controller('api/models')
export class ModelsController {
  constructor(private modelsService: ModelsService) {}

  @Get()
  findAll(
    @Query('lab') lab?: string,
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    return this.modelsService.findAll({ lab, category, search })
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.modelsService.findOne(id)
  }
}
```

---

## main.ts (CORS setup)
```typescript
import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.enableCors({
    origin: 'http://localhost:3000', // Next.js frontend
    credentials: true,
  })

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))

  await app.listen(process.env.PORT ?? 3001)
  console.log('NestJS running on http://localhost:3001')
}
bootstrap()
```

---

## User Schema (Mongoose)
```typescript
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document } from 'mongoose'

export type UserDocument = User & Document

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true, minlength: 2 })
  name: string

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string

  @Prop({ required: true, select: false })
  password: string
}

export const UserSchema = SchemaFactory.createForClass(User)
```

---

## Rules
- Password NEVER returned in API response
- All data endpoints return plain JSON arrays/objects
- Auth endpoints return `{ token, user }` — never password in user object
- Use `class-validator` on all DTOs
- Use `@nestjs/mongoose` for MongoDB connection
- JWT secret from `process.env.JWT_SECRET`
- CORS enabled for `http://localhost:3000` only
