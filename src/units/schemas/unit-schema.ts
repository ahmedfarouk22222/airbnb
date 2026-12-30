import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Types } from 'mongoose';
import { ModelNames } from '../../common/data-access/model-names.enum.js';

@Schema({ _id: false })
export class UnitAvailability {
  @Prop({ required: true })
  from: Date;
  @Prop({ required: true })
  to: Date;
}
export const UnitAvailabilitySchema =
  SchemaFactory.createForClass(UnitAvailability);

@Schema({ timestamps: true })
export class Unit {
  @Prop({ required: true, trim: true })
  title: string;
  @Prop({ required: true, trim: true })
  description: string;
  @Prop({ required: true, trim: true })
  address: string;
  @Prop({ type: [String], default: [] })
  photos: string[];
  @Prop({ required: true, min: 0 })
  costPerDay: number;
  @Prop({ type: [UnitAvailabilitySchema], default: [] })
  availability: UnitAvailability[];
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: ModelNames.COUNTRIES,
    required: true,
  })
  country: Types.ObjectId;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: ModelNames.CITIES,
    required: true,
  })
  city: Types.ObjectId;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: ModelNames.UNIT_CATEGORIES,
    required: true,
  })
  unitCategory: Types.ObjectId;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: ModelNames.USERS,
    required: true,
  })
  user: Types.ObjectId;
  @Prop({ required: true, min: 1 })
  roomsCount: number;
  @Prop({ required: true, min: 1 })
  adultCount: number;
  @Prop({ default: 0, min: 0 })
  kidsCount: number;
  @Prop({ default: false })
  hasInternetService: boolean;
  @Prop({ default: false })
  hasKitchen: boolean;
  @Prop({ default: false })
  hasPrivateGarage: boolean;
  @Prop({ default: true })
  isActive: boolean;
  @Prop({ default: false })
  isDeleted: boolean;
  @Prop()
  deletedAt: Date;
}
export const UnitSchema = SchemaFactory.createForClass(Unit);
