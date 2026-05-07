import { Module } from '@nestjs/common';
import { StatController } from './stat.controller';
import { StatService } from './stat.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Stat, StatSchema } from 'src/schema/stat.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Stat.name, schema: StatSchema },
    ]),
  ],
  controllers: [StatController],
  providers: [StatService],
  exports: [StatService]
})
export class StatModule {}
