import { Injectable } from '@nestjs/common';
import { SubscriptionsService } from '../modules/subscription/subscriptions.service';
import { SubscriptionDocument } from '../modules/subscription/schemas/subscription.schema';

export interface UpcomingRenewal {
  subscriptionId: string;
  serviceName: string;
  price: number;
  currency: string;
  renewalDate: Date;
}

export interface DashboardSummary {
  totalMonthlySpend: number;
  currency: string;
  activeCount: number;
  upcomingRenewals: UpcomingRenewal[];
  byCategory: Record<string, number>;
}

@Injectable()
export class DashboardService {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  async getSummary(userId: string): Promise<DashboardSummary> {
    const subscriptions = await this.subscriptionsService.findByUserId(userId);

    let totalMonthlySpend = 0;
    const byCategory: Record<string, number> = {};
    const now = new Date();
    const in30Days = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const upcomingRenewals: UpcomingRenewal[] = [];

    for (const sub of subscriptions) {
      const monthly = this.toMonthlyAmount(sub);
      totalMonthlySpend += monthly;

      const category = sub.category ?? 'other';
      byCategory[category] = (byCategory[category] ?? 0) + monthly;

      if (sub.renewalDate && sub.renewalDate >= now && sub.renewalDate <= in30Days) {
        upcomingRenewals.push({
          subscriptionId: sub._id.toString(),
          serviceName: sub.serviceName,
          price: sub.price,
          currency: sub.currency,
          renewalDate: sub.renewalDate,
        });
      }
    }

    // Round to 2 decimal places
    totalMonthlySpend = Math.round(totalMonthlySpend * 100) / 100;
    for (const key of Object.keys(byCategory)) {
      byCategory[key] = Math.round(byCategory[key] * 100) / 100;
    }

    upcomingRenewals.sort((a, b) => a.renewalDate.getTime() - b.renewalDate.getTime());

    return {
      totalMonthlySpend,
      currency: 'USD',
      activeCount: subscriptions.length,
      upcomingRenewals,
      byCategory,
    };
  }

  private toMonthlyAmount(sub: SubscriptionDocument): number {
    switch (sub.billingCycle) {
      case 'monthly':
        return sub.price;
      case 'yearly':
        return sub.price / 12;
      case 'weekly':
        return (sub.price * 52) / 12;
      case 'one-time':
        return 0;
      default:
        return sub.price;
    }
  }
}
