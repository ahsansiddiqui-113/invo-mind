import { Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { RequestUser } from '../auth/strategies/jwt.strategy';
import { AiParserService } from './ai-parser.service';

@Controller('ai-parser')
export class AiParserController {
  constructor(private readonly aiParserService: AiParserService) {}

  @Post('parse')
  @UseGuards(JwtAuthGuard)
  async parse(@CurrentUser() user: RequestUser): Promise<{ parsed: number }> {
    const parsed = await this.aiParserService.parseForUser(user.userId);
    return { parsed };
  }
}
