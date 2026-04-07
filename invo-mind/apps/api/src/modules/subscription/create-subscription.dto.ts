import {
  IsDateString,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateSubscriptionDto {
  @IsMongoId()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  serviceName: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  @IsOptional()
  currency?: string;

  @IsEnum(['monthly', 'yearly', 'weekly', 'one-time'])
  billingCycle: string;

  @IsDateString()
  @IsOptional()
  renewalDate?: string;

  @IsDateString()
  @IsOptional()
  trialEnd?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsMongoId()
  @IsOptional()
  sourceEmailId?: string;
}
