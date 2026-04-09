import { Module } from '@nestjs/common';
import { AuthModule } from '../../auth/auth.module';
import { EmailModule } from '../emails/email.module';
import { UsersModule } from '../users/user.module';
import { GmailService } from './gmail.service';
import { GmailController } from './gmail.controller';

@Module({
  imports: [AuthModule, EmailModule, UsersModule],
  providers: [GmailService],
  controllers: [GmailController],
})
export class GmailModule {}
