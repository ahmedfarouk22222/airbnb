import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class RefreshToken {
  @Prop()
  userId: string;
  @Prop()
  refreshToken: string;
}
export const refreshTokenSchema = SchemaFactory.createForClass(RefreshToken);
