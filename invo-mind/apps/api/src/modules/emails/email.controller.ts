import { Controller, Get, Param, Query } from '@nestjs/common';
import { EmailService } from './email.service';

@Controller('emails')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Get()
  findByUser(@Query('userId') userId: string) {
    return this.emailService.findByUserId(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.emailService.findById(id);
  }
}