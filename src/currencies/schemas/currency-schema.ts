import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Currency {
  @Prop({ required: true })
  name: string;
  @Prop({ required: true, uppercase: true, trim: true })
  code: string;
  @Prop({ default: '' })
  isDeleted: boolean;
  @Prop()
  deletedAt: Date;
}
export const CurrencySchema = SchemaFactory.createForClass(Currency);
