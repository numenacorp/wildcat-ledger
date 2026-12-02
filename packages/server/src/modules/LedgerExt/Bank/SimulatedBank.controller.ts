import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ServiceError } from '@/modules/Items/ServiceError';
import { TenantAgnosticRoute } from '@/modules/Tenancy/TenancyGlobal.guard';
import { IgnoreUserVerifiedRoute } from '@/modules/Auth/guards/EnsureUserVerified.guard';
import { IgnoreTenantInitializedRoute } from '@/modules/Tenancy/EnsureTenantIsInitialized.guard';
import { IgnoreTenantSeededRoute } from '@/modules/Tenancy/EnsureTenantIsSeeded.guards';
import { IgnoreTenantModelsInitialize } from '@/modules/Tenancy/TenancyInitializeModels.guard';
import { PLAID_CLIENT } from '@/modules/Plaid/Plaid.module';
import {
  SIMULATED_PLAID_ENV,
  SimulatedPlaid,
} from '@/modules/Plaid/SimulatedPlaid';
import {
  AppendSimulatedBankLinesDto,
  PutSimulatedBankFeedDto,
} from './SimulatedBank.dto';

/**
 * Test mode's bank (`PLAID_ENV=simulated`): the feeds the simulated bank
 * answers from. A caller makes a feed, connects it through the ordinary
 * `ledger/bank/plaid/exchange` with the public token answered here, and adds
 * lines as the simulated bank "clears" them. On a server that talks to Plaid
 * these routes answer 404.
 */
@ApiTags('Ledger: Simulated bank')
@Controller('ledger/simulated-bank')
// A feed belongs to the simulated bank, not to a workspace.
@TenantAgnosticRoute()
@IgnoreUserVerifiedRoute()
@IgnoreTenantInitializedRoute()
@IgnoreTenantSeededRoute()
@IgnoreTenantModelsInitialize()
export class SimulatedBankController {
  constructor(
    @Inject(PLAID_CLIENT)
    private readonly plaid: unknown,
    private readonly config: ConfigService,
  ) {}

  private bank(): SimulatedPlaid {
    if (
      this.config.get('plaid.env') !== SIMULATED_PLAID_ENV ||
      !(this.plaid instanceof SimulatedPlaid)
    ) {
      throw new ServiceError(
        'not_found',
        'The bank is not simulated on this server.',
        {},
        HttpStatus.NOT_FOUND,
      );
    }
    return this.plaid;
  }

  private view(itemId: string) {
    const feed = this.bank().read(itemId);
    if (!feed) {
      throw new ServiceError(
        'simulated_feed_not_found',
        'The simulated feed was not found.',
        { itemId },
        HttpStatus.NOT_FOUND,
      );
    }
    return {
      itemId: feed.item_id,
      publicToken: `simulated-public-${feed.item_id}`,
      institutionId: feed.institution_id,
      institutionName: feed.institution_name,
      accounts: feed.accounts.map((a) => ({
        accountId: a.account_id,
        name: a.name,
        mask: a.mask,
        type: a.type,
        subtype: a.subtype,
        openingBalance: a.opening_balance,
      })),
      lines: feed.transactions.length,
    };
  }

  @Get('feeds/:itemId')
  @ApiOperation({ summary: 'A simulated feed: its accounts and line count' })
  async get(@Param('itemId') itemId: string) {
    return { data: this.view(itemId) };
  }

  @Put('feeds/:itemId')
  @ApiOperation({
    summary:
      'Make a simulated feed or replace its institution and accounts; lines given are added to those it holds',
  })
  async put(
    @Param('itemId') itemId: string,
    @Body() dto: PutSimulatedBankFeedDto,
  ) {
    this.bank().put({
      item_id: itemId,
      institution_id: dto.institutionId,
      institution_name: dto.institutionName,
      accounts: dto.accounts.map((a) => ({
        account_id: a.accountId,
        name: a.name,
        mask: a.mask ?? null,
        type: a.type,
        subtype: a.subtype ?? null,
        opening_balance: Number(a.openingBalance ?? 0),
      })),
      transactions: (dto.lines ?? []).map(line),
    });
    return { data: this.view(itemId) };
  }

  @Post('feeds/:itemId/lines')
  @HttpCode(200)
  @ApiOperation({
    summary:
      'Add lines to the end of a simulated feed; a line id it already holds is left as it is',
  })
  async append(
    @Param('itemId') itemId: string,
    @Body() dto: AppendSimulatedBankLinesDto,
  ) {
    this.bank().append(itemId, dto.lines.map(line));
    return { data: this.view(itemId) };
  }

  @Delete('feeds/:itemId')
  @ApiOperation({ summary: 'Remove a simulated feed' })
  async remove(@Param('itemId') itemId: string) {
    this.bank().remove(itemId);
    return { data: null };
  }
}

const line = (l: AppendSimulatedBankLinesDto['lines'][number]) => ({
  transaction_id: l.id,
  account_id: l.accountId,
  date: l.postedOn,
  // The routes speak as the ledger does (money in is positive); Plaid counts
  // money leaving as positive.
  amount: -Number(l.amount),
  name: l.description,
  merchant_name: l.counterparty ?? null,
});
