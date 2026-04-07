import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Subscription, SubscriptionDocument } from './schemas/subscription.schema';
import { CreateSubscriptionDto } from './create-subscription.dto';
import { UpdateSubscriptionDto } from './update-subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectModel(Subscription.name) private readonly subscriptionModel: Model<SubscriptionDocument>,
  ) {}

  async create(dto: CreateSubscriptionDto): Promise<SubscriptionDocument> {
    const subscription = new this.subscriptionModel({
      ...dto,
      userId: new Types.ObjectId(dto.userId),
      sourceEmailId: dto.sourceEmailId ? new Types.ObjectId(dto.sourceEmailId) : undefined,
    });
    return subscription.save();
  }

  async findByUserId(userId: string): Promise<SubscriptionDocument[]> {
    return this.subscriptionModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ renewalDate: 1 })
      .exec();
  }

  async findById(id: string): Promise<SubscriptionDocument> {
    const subscription = await this.subscriptionModel.findById(new Types.ObjectId(id)).exec();
    if (!subscription) throw new NotFoundException(`Subscription ${id} not found`);
    return subscription;
  }

  async update(id: string, dto: UpdateSubscriptionDto): Promise<SubscriptionDocument> {
    const subscription = await this.subscriptionModel
      .findByIdAndUpdate(new Types.ObjectId(id), { $set: dto }, { new: true, runValidators: true })
      .exec();
    if (!subscription) throw new NotFoundException(`Subscription ${id} not found`);
    return subscription;
  }

  async remove(id: string): Promise<void> {
    const result = await this.subscriptionModel.findByIdAndDelete(new Types.ObjectId(id)).exec();
    if (!result) throw new NotFoundException(`Subscription ${id} not found`);
  }
}