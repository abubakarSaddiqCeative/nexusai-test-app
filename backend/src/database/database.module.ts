import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const uri = config.get<string>('MONGODB_URI');

        // If a real URI is provided (and not the placeholder), use it directly
        if (uri && !uri.includes('placeholder')) {
          console.log('[DB] Connecting to MongoDB Atlas...');
          return { uri };
        }

        // Otherwise spin up an in-memory MongoDB instance automatically
        console.log('[DB] No MONGODB_URI found — starting in-memory MongoDB...');
        const { MongoMemoryServer } = await import('mongodb-memory-server');
        const mongod = await MongoMemoryServer.create();
        const memUri = mongod.getUri();
        console.log(`[DB] In-memory MongoDB ready at ${memUri}`);
        return { uri: memUri };
      },
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
