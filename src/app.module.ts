import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { CacheModule } from '@nestjs/cache-manager';
import { PlayerModule } from './player/player.module';
import { NationalityModule } from './nationality/nationality.module';
import { StatModule } from './stat/stat.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 1000 * 10,
          limit: 10,
        },
      ],
    }),
    CacheModule.register({
      isGlobal: true,
      ttl: 1000 * 60,
    }),
    MongooseModule.forRoot(process.env.DB_URI),
    PlayerModule,
    NationalityModule,
    StatModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard
    },
  ],
})
export class AppModule {}
