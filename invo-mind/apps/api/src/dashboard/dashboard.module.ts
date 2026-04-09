import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { SubscriptionsModule } from '../modules/subscription/subscription.module';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [AuthModule, SubscriptionsModule],
  providers: [DashboardService],
  controllers: [DashboardController],
})
export class DashboardModule {}
