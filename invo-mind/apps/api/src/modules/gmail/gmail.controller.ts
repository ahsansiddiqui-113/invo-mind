import { Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import type { RequestUser } from '../../auth/strategies/jwt.strategy';
import { GmailService } from './gmail.service';

@Controller('gmail')
export class GmailController {
  constructor(private readonly gmailService: GmailService) {}

  @Post('sync')
  @UseGuards(JwtAuthGuard)
  async sync(@CurrentUser() user: RequestUser): Promise<{ synced: number }> {
    const synced = await this.gmailService.syncInvoiceEmails(user.userId);
    return { synced };
  }
}
