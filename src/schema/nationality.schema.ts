import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

export type NationalityDocument = HydratedDocument<Nationality>;

@Schema({ timestamps: true })
export class Nationality extends Document {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop()
  flagUrl: string;
}

export const NationalitySchema = SchemaFactory.createForClass(Nationality);
