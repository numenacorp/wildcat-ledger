import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiCommonHeaders } from '@/common/decorators/ApiCommonHeaders';
import { LedgerWorkspaceGuard } from '../Workspaces/LedgerWorkspace.guard';
import {
  BankLineMemoDto,
  BulkCategorizeBankLinesDto,
  BulkUncategorizeBankLinesDto,
  CategorizeBankLineDto,
  CreateBankLinkTokenDto,
  ExchangeBankLinkDto,
} from './LedgerBank.dto';
import { LedgerBankAccountsService } from './LedgerBankAccounts.service';
import { LedgerBankLinesService } from './LedgerBankLines.service';

/**
 * The bank feed: connections to a bank, the accounts they bring, and the
 * lines on those accounts.
 */
@ApiTags('Ledger: Bank')
@Controller('ledger/bank')
@ApiCommonHeaders()
@UseGuards(LedgerWorkspaceGuard)
export class LedgerBankController {
  constructor(
    private readonly bankAccounts: LedgerBankAccountsService,
    private readonly lines: LedgerBankLinesService,
  ) {}

  // ------------------------------------------------------ connections --

  @Post('plaid/link-token')
  @HttpCode(200)
  @ApiOperation({
    summary:
      'A token that opens Plaid Link, to connect a bank or, with an item named, to repair its connection',
  })
  async linkToken(@Body() dto: CreateBankLinkTokenDto) {
    return { data: await this.bankAccounts.linkToken(dto.itemId) };
  }

  @Post('plaid/exchange')
  @HttpCode(200)
  @ApiOperation({
    summary:
      'Finish a connection made in Plaid Link: its accounts are made and its first lines read',
  })
  async exchange(@Body() dto: ExchangeBankLinkDto) {
    return { data: await this.bankAccounts.exchange(dto) };
  }

  @Post('plaid/items/:itemId/unlink')
  @HttpCode(200)
  @ApiOperation({
    summary: 'End a connection and archive its accounts. Their lines stay',
  })
  async unlink(@Param('itemId') itemId: string) {
    await this.bankAccounts.unlink(itemId);
    return { data: null };
  }

  @Post('sync')
  @HttpCode(200)
  @ApiOperation({ summary: 'Read every connection up to date from its bank' })
  async sync() {
    return { data: await this.bankAccounts.syncAll() };
  }

  // --------------------------------------------------------- accounts --

  @Get('accounts')
  @ApiOperation({ summary: 'List bank accounts, oldest made first' })
  async accounts() {
    return { data: await this.bankAccounts.list() };
  }

  @Get('manual-accounts')
  @ApiOperation({ summary: 'List bank accounts kept by hand: none yet' })
  manualAccounts() {
    return { data: [] };
  }

  @Post('accounts/:id/confirm')
  @HttpCode(200)
  @ApiOperation({
    summary: "Say an account is the business's: its lines are let through",
  })
  async confirm(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.bankAccounts.confirm(id) };
  }

  @Post('accounts/:id/exclude')
  @HttpCode(200)
  @ApiOperation({
    summary: "Say an account is not the business's: its lines stay held back",
  })
  async exclude(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.bankAccounts.exclude(id) };
  }

  @Post('accounts/:id/archive')
  @HttpCode(200)
  @ApiOperation({ summary: 'Hide an account. The lines it has stay' })
  async archive(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.bankAccounts.archive(id) };
  }

  // ------------------------------------------------------------ lines --

  @Get('transactions')
  @ApiOperation({
    summary:
      'List bank lines of confirmed accounts. Connections not read lately are read from their bank first',
  })
  transactions(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('categorized') categorized?: string,
    @Query('direction') direction?: string,
    @Query('q') q?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('amountMin') amountMin?: string,
    @Query('amountMax') amountMax?: string,
    @Query('bankAccountIds') bankAccountIds?: string,
    @Query('sortBy') sortBy?: string,
    @Query('order') order?: string,
    @Query('sync') sync?: string,
  ) {
    return this.lines.list({
      page,
      pageSize,
      categorized,
      direction,
      q,
      from,
      to,
      amountMin,
      amountMax,
      bankAccountIds,
      sortBy,
      order,
      sync,
    });
  }

  @Post('transactions/bulk-categorize')
  @HttpCode(200)
  @ApiOperation({ summary: 'Categorize several lines, all of them or none' })
  async categorizeMany(@Body() dto: BulkCategorizeBankLinesDto) {
    return { data: await this.lines.categorizeMany(dto.lines) };
  }

  @Post('transactions/bulk-uncategorize')
  @HttpCode(200)
  @ApiOperation({ summary: 'Uncategorize several lines, all of them or none' })
  async uncategorizeMany(@Body() dto: BulkUncategorizeBankLinesDto) {
    return { data: await this.lines.uncategorizeMany(dto.lineIds) };
  }

  @Get('transactions/:id')
  @ApiOperation({ summary: 'Read one bank line' })
  async transaction(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.lines.get(id) };
  }

  @Put('transactions/:id/categorize')
  @ApiOperation({
    summary:
      'Say what a line is: one account, a split over several, or an exclusion. Posts its entry on the day of the line',
  })
  async categorize(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CategorizeBankLineDto,
  ) {
    return { data: await this.lines.categorize(id, dto) };
  }

  @Put('transactions/:id/uncategorize')
  @ApiOperation({
    summary: 'Put a line back to be dealt with, taking its entry out',
  })
  async uncategorize(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.lines.uncategorize(id) };
  }

  @Put('transactions/:id/memo')
  @ApiOperation({ summary: "Set or clear a line's memo" })
  async memo(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: BankLineMemoDto,
  ) {
    return { data: await this.lines.setMemo(id, dto.memo) };
  }
}
