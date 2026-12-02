import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { StrictDto } from '@/common/decorators/StrictDto';

/** The most lines one call adds to a simulated feed. */
export const SIMULATED_BANK_MAX_LINES = 5000;

const SIGNED_MONEY = /^-?\d{1,10}(\.\d{1,2})?$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[A-Za-z0-9_-]{1,80}$/;

@StrictDto()
export class SimulatedBankAccountDto {
  @ApiProperty()
  @IsString()
  @Matches(ID)
  accountId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(8)
  mask?: string | null;

  @ApiProperty({ enum: ['depository', 'credit'] })
  @IsIn(['depository', 'credit'])
  type: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(60)
  subtype?: string | null;

  @ApiProperty({
    required: false,
    description: "The balance before the feed's first line",
  })
  @IsOptional()
  @Matches(SIGNED_MONEY)
  openingBalance?: string;
}

@StrictDto()
export class SimulatedBankLineDto {
  @ApiProperty()
  @IsString()
  @Matches(ID)
  id: string;

  @ApiProperty()
  @IsString()
  @Matches(ID)
  accountId: string;

  @ApiProperty({ description: 'The day it posted, YYYY-MM-DD' })
  @Matches(DAY)
  postedOn: string;

  @ApiProperty({ description: 'Money in is positive, money out negative' })
  @Matches(SIGNED_MONEY)
  amount: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  counterparty?: string | null;
}

@StrictDto()
export class PutSimulatedBankFeedDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  institutionId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  institutionName: string;

  @ApiProperty({ type: [SimulatedBankAccountDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => SimulatedBankAccountDto)
  accounts: SimulatedBankAccountDto[];

  @ApiProperty({ type: [SimulatedBankLineDto], required: false })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(SIMULATED_BANK_MAX_LINES)
  @ValidateNested({ each: true })
  @Type(() => SimulatedBankLineDto)
  lines?: SimulatedBankLineDto[];
}

@StrictDto()
export class AppendSimulatedBankLinesDto {
  @ApiProperty({ type: [SimulatedBankLineDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(SIMULATED_BANK_MAX_LINES)
  @ValidateNested({ each: true })
  @Type(() => SimulatedBankLineDto)
  lines: SimulatedBankLineDto[];
}
