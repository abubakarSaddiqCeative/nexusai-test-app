# Skill: NestJS Backend

## Version & Setup
NestJS v10+ with TypeScript strict mode

## Install Command
```bash
# Backend project
npx @nestjs/cli new backend --package-manager npm --skip-git

# Core packages
npm install @nestjs/mongoose mongoose @nestjs/jwt @nestjs/passport passport passport-jwt bcryptjs class-validator class-transformer
npm install --save-dev @types/bcryptjs @types/passport-jwt
```

## Module Structure Pattern
```typescript
// Every feature: module + controller + service
@Module({
  imports: [...],
  controllers: [FeatureController],
  providers: [FeatureService],
  exports: [FeatureService],  // only if used by other modules
})
export class FeatureModule {}
```

## Controller Pattern
```typescript
import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common'

@Controller('api/resource')
export class ResourceController {
  constructor(private readonly resourceService: ResourceService) {}

  @Get()
  findAll(@Query('filter') filter?: string) {
    return this.resourceService.findAll(filter)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.resourceService.findOne(id)
  }
}
```

## Service Pattern (JSON data)
```typescript
import { Injectable, NotFoundException } from '@nestjs/common'
import data from '../data/resource.json'

@Injectable()
export class ResourceService {
  findAll() {
    return data
  }

  findOne(id: string) {
    const item = data.find(d => d.id === id)
    if (!item) throw new NotFoundException(`Item ${id} not found`)
    return item
  }
}
```

## DTO Validation
```typescript
import { IsString, IsEmail, MinLength, MaxLength, IsOptional } from 'class-validator'

export class CreateDto {
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: string

  @IsEmail()
  email: string

  @IsString()
  @MinLength(8)
  password: string

  @IsOptional()
  @IsString()
  bio?: string
}
```

## JWT Strategy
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

## JWT Auth Guard
```typescript
import { Injectable } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

## AppModule Setup
```typescript
import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './auth/auth.module'
import { ModelsModule } from './models/models.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    AuthModule,
    ModelsModule,
    // other data modules...
  ],
})
export class AppModule {}
```

## Error Response Pattern
NestJS built-in exceptions:
```typescript
throw new NotFoundException('Model not found')         // 404
throw new ConflictException('Email already registered') // 409
throw new UnauthorizedException('Invalid credentials')  // 401
throw new BadRequestException('Validation failed')      // 400
```

## CORS + Validation Setup (main.ts)
```typescript
app.enableCors({ origin: 'http://localhost:3000', credentials: true })
app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
```
