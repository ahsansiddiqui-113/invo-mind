import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type SubscriptionDocument = HydratedDocument<Subscription>;

@Schema({ timestamps: true })
export class Subscription {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId!: Types.ObjectId;

  @Prop({ required: true, trim: true })
  serviceName!: string;

  @Prop({ required: true, min: 0 })
  price!: number;

  @Prop({ required: true, default: 'USD' })
  currency!: string;

  @Prop({ required: true, enum: ['monthly', 'yearly', 'weekly', 'one-time'] })
  billingCycle!: string;

  @Prop()
  renewalDate!: Date;

  @Prop()
  trialEnd!: Date;

  @Prop({ default: 'other' })
  category!: string;

  @Prop({ type: Types.ObjectId, ref: 'Email' })
  sourceEmailId!: Types.ObjectId;
}

export const SubscriptionSchema = SchemaFactory.createForClass(Subscription);