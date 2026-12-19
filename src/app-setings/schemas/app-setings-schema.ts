import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
@Schema({ timestamps: true })
export class AppSetings {
  @Prop({ required: true, min: 10 })
  minPrice: string;
  @Prop({ required: true, default: 0, in: 10, max: 25 })
  vatRate: Number;
}
export const AppSetingsSchema = SchemaFactory.createForClass(AppSetings);
