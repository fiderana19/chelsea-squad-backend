import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Document } from 'mongoose';
import { Player } from './player.schema';

export type StatDocument = HydratedDocument<Stat>;

@Schema({ timestamps: true })
export class Stat extends Document {
  @Prop({ default: 0 })
  goals: number;

  @Prop({ default: 0 })
  assists: number;

  @Prop({ default: 0 })
  matches: number;

  @Prop({ default: 0 })
  saves: number;

  @Prop({ default: 0 })
  goalsAgainst: number;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true, unique: true  })
  player: Player;
}

export const StatSchema = SchemaFactory.createForClass(Stat);
