import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { StrictDto } from '@/common/decorators/StrictDto';
import { MONEY_PATTERN } from '../Trade/LedgerBill.dto';
import { BANK_BULK_MAX, BANK_SPLIT_MAX_PARTS } from './bank.constants';

const present = (key: string) => (dto: Record<string, unknown>) =>
  dto[key] !== null && dto[key] !== undefined;

const optional =
  (...decorators: PropertyDecorator[]) =>
  (target: object, key: string) => {
    ApiProperty({ required: false, nullable: true })(target, key);
    ValidateIf(present(key))(target, key);
    decorators.forEach((decorator) => decorator(target, key));
  };

@StrictDto()
export class CreateBankLinkTokenDto {
  @optional(IsString(), IsNotEmpty(), MaxLength(255))
  itemId?: string | null;
}

@StrictDto()
export class ExchangeBankLinkDto {
  @ApiProperty({ description: 'The public token Plaid Link answered with' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  publicToken: string;

  @optional(IsString(), MaxLength(255))
  institutionId?: string | null;

  @optional(IsString(), MaxLength(255))
  institutionName?: string | null;
}

/** An account named by a value its metadata carries under a key. */
@StrictDto()
export class BankLineAccountMetadataDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  key: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  value: string;
}

/** One account a line is categorized to, and how much of the line goes there. */
@StrictDto()
export class BankLinePartDto {
  @optional(IsInt(), Min(1))
  accountId?: number | null;

  @ApiProperty({
    required: false,
    nullable: true,
    type: BankLineAccountMetadataDto,
    description:
      'Names the account by a value its metadata carries, in place of its id',
  })
  @ValidateIf(present('accountMetadata'))
  @ValidateNested()
  @Type(() => BankLineAccountMetadataDto)
  accountMetadata?: BankLineAccountMetadataDto | null;

  @ApiProperty({
    required: false,
    nullable: true,
    description:
      'A decimal string, above zero. Left out on a single part, which takes the whole line',
  })
  @ValidateIf(present('amount'))
  @IsString()
  @Matches(MONEY_PATTERN)
  amount?: string | null;
}

/**
 * What a bank line is: the account or accounts it belongs to, or a reason it
 * belongs to none. One of `parts` and `exclusionType` is given.
 */
@StrictDto()
export class CategorizeBankLineDto {
  @ApiProperty({ required: false, nullable: true, type: [BankLinePartDto] })
  @ValidateIf(present('parts'))
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(BANK_SPLIT_MAX_PARTS)
  @ValidateNested({ each: true })
  @Type(() => BankLinePartDto)
  parts?: BankLinePartDto[] | null;

  @optional(IsString(), IsNotEmpty(), MaxLength(60))
  exclusionType?: string | null;
}

@StrictDto()
export class BulkCategorizeItemDto extends CategorizeBankLineDto {
  @ApiProperty()
  @IsInt()
  @Min(1)
  lineId: number;
}

@StrictDto()
export class BulkCategorizeBankLinesDto {
  @ApiProperty({ type: [BulkCategorizeItemDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(BANK_BULK_MAX)
  @ValidateNested({ each: true })
  @Type(() => BulkCategorizeItemDto)
  lines: BulkCategorizeItemDto[];
}

@StrictDto()
export class BulkUncategorizeBankLinesDto {
  @ApiProperty({ type: [Number] })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(BANK_BULK_MAX)
  @IsInt({ each: true })
  lineIds: number[];
}

@StrictDto()
export class BankLineMemoDto {
  @optional(IsString(), MaxLength(65535))
  memo?: string | null;
}
