import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type EmailDocument = HydratedDocument<Email>;

@Schema({ timestamps: true })
export class Email {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId!: Types.ObjectId;

  @Prop({ required: true })
  subject!: string;

  @Prop({ required: true })
  from!: string;

  @Prop()
  snippet!: string;

  @Prop()
  body!: string;

  @Prop({ required: true })
  receivedAt!: Date;

  @Prop({ default: false, index: true })
  parsed!: boolean;

  @Prop({ sparse: true, unique: true })
  gmailMessageId!: string;
}

export const EmailSchema = SchemaFactory.createForClass(Email);