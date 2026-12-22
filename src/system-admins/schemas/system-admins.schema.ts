import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class SystemAdmin {
  @Prop({ required: true })
  name: string;
  @Prop({ unique: true, required: true })
  email: string;
  @Prop({ required: true })
  password: string;
  @Prop({ default: false })
  isDeleted: boolean;
  @Prop()
  deletedAt: Date;
  @Prop({ default: false })
  isActive: boolean;
}
export const SystemAminSchema = SchemaFactory.createForClass(SystemAdmin);
