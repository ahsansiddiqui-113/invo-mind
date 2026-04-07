import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Email, EmailDocument } from './schemas/email.schema';
import { CreateEmailDto } from './create-email.dto';

@Injectable()
export class EmailService {
  constructor(@InjectModel(Email.name) private readonly emailModel: Model<EmailDocument>) {}

  async create(dto: CreateEmailDto): Promise<EmailDocument> {
    const email = new this.emailModel({
      ...dto,
      userId: new Types.ObjectId(dto.userId),
    });
    return email.save();
  }

  async findByUserId(userId: string): Promise<EmailDocument[]> {
    return this.emailModel.find({ userId: new Types.ObjectId(userId) }).sort({ receivedAt: -1 }).exec();
  }

  async findById(id: string): Promise<EmailDocument> {
    const email = await this.emailModel.findById(new Types.ObjectId(id)).exec();
    if (!email) throw new NotFoundException(`Email ${id} not found`);
    return email;
  }

  async findUnparsed(): Promise<EmailDocument[]> {
    return this.emailModel.find({ parsed: false }).sort({ receivedAt: 1 }).exec();
  }

  async markAsParsed(id: string): Promise<EmailDocument> {
    const email = await this.emailModel
      .findByIdAndUpdate(new Types.ObjectId(id), { $set: { parsed: true } }, { new: true })
      .exec();
    if (!email) throw new NotFoundException(`Email ${id} not found`);
    return email;
  }

  async findByGmailMessageId(gmailMessageId: string): Promise<EmailDocument | null> {
    return this.emailModel.findOne({ gmailMessageId }).exec();
  }

  async findUnparsedByUserId(userId: string): Promise<EmailDocument[]> {
    return this.emailModel
      .find({ userId: new Types.ObjectId(userId), parsed: false })
      .sort({ receivedAt: 1 })
      .exec();
  }
}