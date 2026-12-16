import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Types } from 'mongoose';
import { ModelNames } from '../../common/data-access/model-names.enum.js';

@Schema({ timestamps: true })
export class City {
  @Prop({ required: true })
  name: string;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: ModelNames.COUNTRIES,
    required: true,
  })
  country: Types.ObjectId;
  @Prop({ default: false })
  isDeleted: boolean;
  @Prop()
  deletedAt: Date;
}
export const CitySchema = SchemaFactory.createForClass(City);
