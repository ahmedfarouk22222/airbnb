import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class UnitCategory {
  @Prop({ required: true, trim: true })
  name: string;
  @Prop({ default: '' })
  icon: string;
  @Prop({ default: false })
  isDeleted: boolean;
  @Prop()
  deletedAt: Date;
}
export const UnitCategorySchema = SchemaFactory.createForClass(UnitCategory);
