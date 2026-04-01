import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ModelsModule } from './models/models.module';
import { LabsModule } from './labs/labs.module';
import { AgentsModule } from './agents/agents.module';
import { ResearchModule } from './research/research.module';
import { ComparisonModule } from './comparison/comparison.module';
import { UseCasesModule } from './use-cases/use-cases.module';
import { BudgetModule } from './budget/budget.module';
import { FeaturesModule } from './features/features.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    ModelsModule,
    LabsModule,
    AgentsModule,
    ResearchModule,
    ComparisonModule,
    UseCasesModule,
    BudgetModule,
    FeaturesModule,
  ],
})
export class AppModule {}
