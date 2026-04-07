import { IsBoolean, IsDateString, IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateEmailDto {
  @IsMongoId()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  subject: string;

  @IsString()
  @IsNotEmpty()
  from: string;

  @IsString()
  @IsOptional()
  snippet?: string;

  @IsString()
  @IsOptional()
  body?: string;

  @IsDateString()
  @IsNotEmpty()
  receivedAt: string;

  @IsBoolean()
  @IsOptional()
  parsed?: boolean;

  @IsString()
  @IsOptional()
  gmailMessageId?: string;
}
