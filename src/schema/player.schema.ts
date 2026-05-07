import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Document } from 'mongoose';
import { Nationality } from './nationality.schema';

export type PlayerDocument = HydratedDocument<Player>;

@Schema({ timestamps: true })
export class Player extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, enum: ['GK', 'DF', 'MID', 'FWD'] })
  position: string;

  @Prop()
  age: number;

  @Prop()
  shirt: number;
  
  @Prop({ required: true })
  height: string;

  @Prop({ required: true })
  weight: string;

  @Prop({ required: true })
  profile: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Nationality' })
  nationality: Nationality;
}

export const PlayerSchema = SchemaFactory.createForClass(Player);
