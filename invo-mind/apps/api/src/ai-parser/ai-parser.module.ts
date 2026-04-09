import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { EmailModule } from '../modules/emails/email.module';
import { SubscriptionsModule } from '../modules/subscription/subscription.module';
import { AiParserService } from './ai-parser.service';
import { AiParserController } from './ai-parser.controller';

@Module({
  imports: [AuthModule, EmailModule, SubscriptionsModule],
  providers: [AiParserService],
  controllers: [AiParserController],
})
export class AiParserModule {}
