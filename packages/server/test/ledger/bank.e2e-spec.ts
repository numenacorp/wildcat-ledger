process.env.PLAID_CLIENT_ID = process.env.PLAID_CLIENT_ID || 'test-client';
process.env.PLAID_SECRET = process.env.PLAID_SECRET || 'test-secret';

import request = require('supertest');
import { INestApplication } from '@nestjs/common';
import { PLAID_CLIENT } from '../../src/modules/Plaid/Plaid.module';
import {
  createTestApp,
  createTestWorkspace,
  dropOrganizations,
  TestWorkspace,
} from './harness';

/**
 * The bank feed, with Plaid stood in for. Worked by hand; balances are debits
 * less credits.
 *
 * First Plains Bank brings three accounts under one login:
 *   Operating Checking  a deposit account, the bank says 12,450.10
 *   Fuel Card           a card, the bank says 410.25 owed
 *   Equipment Note      a loan: not a feed of bank lines, so not taken
 *
 * The first read brings:
 *   t1  5 Oct  checking  1,840.00 out   ACH DEBIT BASIN PUMP & SUPPLY
 *   t2  7 Oct  checking 25,310.44 in    DEPOSIT NORTHSIDE HARDWARE
 *   t3  8 Oct  card         96.31 out   LOVES #442
 *   t4  9 Oct  checking     12.00 out   pending: not kept
 *
 * Nothing posts until a line is categorized.
 *   t1 split   6300 Repairs 1,500.00 and 6100 Utilities 340.00
 *                checking -1,840.00   6300 +1,500.00   6100 +340.00
 *   t2         4000 Sales, named by a value of its metadata
 *                checking -1,840.00 + 25,310.44 = +23,470.44   4000 -25,310.44
 *   t3         6200 Fuel
 *                card -96.31   6200 +96.31
 *   t3 again   excluded as personal: card 0.00, 6200 0.00
 *   t1 undone  checking +25,310.44, 6300 and 6100 hold nothing
 *
 * The second read, from the cursor the first left:
 *   t1 changed to 1,850.00: still to deal with, so it takes the change
 *   t2 changed to 1.00:     categorized, so it keeps 25,310.44
 *   t3 removed:             excluded, so it stays
 *   t5 12 Oct checking 55.00 out  WIRE FEE: new
 */
const chart = () => [
  { code: '1000', name: 'Assets', account_type: 'other-current-asset' },
  {
    code: '1300',
    name: 'Deposits',
    account_type: 'other-current-asset',
    parent_code: '1000',
  },
  {
    code: '2000',
    name: 'Liabilities',
    account_type: 'other-current-liability',
  },
  {
    code: '2300',
    name: 'Accrued',
    account_type: 'other-current-liability',
    parent_code: '2000',
  },
  {
    code: '4000',
    name: 'Sales',
    account_type: 'income',
    metadata: { ref: 'SALES_MAIN' },
  },
  { code: '6100', name: 'Utilities', account_type: 'expense' },
  { code: '6200', name: 'Fuel', account_type: 'expense' },
  { code: '6300', name: 'Repairs', account_type: 'expense' },
];

const PLAID_ACCOUNTS = [
  {
    account_id: 'chk',
    name: 'Operating Checking',
    mask: '0000',
    type: 'depository',
    subtype: 'checking',
    balances: { current: 12450.1 },
  },
  {
    account_id: 'card',
    name: 'Fuel Card',
    mask: '3333',
    type: 'credit',
    subtype: 'credit card',
    balances: { current: 410.25 },
  },
  {
    account_id: 'note',
    name: 'Equipment Note',
    mask: '7777',
    type: 'loan',
    subtype: 'business',
    balances: { current: 88000 },
  },
];

const line = (
  id: string,
  account: string,
  date: string,
  amount: number,
  name: string,
  extra: Record<string, unknown> = {},
) => ({
  transaction_id: id,
  account_id: account,
  date,
  amount,
  name,
  merchant_name: null,
  pending: false,
  ...extra,
});

const FIRST_READ = {
  added: [
    line('t1', 'chk', '2026-10-05', 1840, 'ACH DEBIT BASIN PUMP & SUPPLY'),
    line('t2', 'chk', '2026-10-07', -25310.44, 'DEPOSIT NORTHSIDE HARDWARE'),
    line('t3', 'card', '2026-10-08', 96.31, 'LOVES #442', {
      merchant_name: "Love's",
    }),
    line('t4', 'chk', '2026-10-09', 12, 'POS HOLD', { pending: true }),
  ],
  modified: [],
  removed: [],
  accounts: PLAID_ACCOUNTS,
  next_cursor: 'c1',
  has_more: false,
};

const SECOND_READ = {
  added: [line('t5', 'chk', '2026-10-12', 55, 'WIRE FEE')],
  modified: [
    line('t1', 'chk', '2026-10-05', 1850, 'ACH DEBIT BASIN PUMP & SUPPLY'),
    line('t2', 'chk', '2026-10-07', -1, 'DEPOSIT NORTHSIDE HARDWARE'),
  ],
  removed: [{ transaction_id: 't3' }],
  accounts: PLAID_ACCOUNTS,
  next_cursor: 'c2',
  has_more: false,
};

const NOTHING_NEW = (cursor: string) => ({
  added: [],
  modified: [],
  removed: [],
  accounts: PLAID_ACCOUNTS,
  next_cursor: cursor,
  has_more: false,
});

describe('Ledger extension: the bank feed', () => {
  let app: INestApplication;
  let ws: TestWorkspace;
  let plaid: any;
  const cursors: Array<string | undefined> = [];
  let reads: any[] = [];
  const ids: Record<string, number> = {};
  let checking: any;
  let card: any;

  const http = () => request(app.getHttpServer());
  const get = (path: string, query: Record<string, unknown> = {}) =>
    http().get(path).query(query).set(ws.headers());
  const post = (path: string, body: unknown = {}) =>
    http()
      .post(path)
      .set(ws.headers())
      .send(body as object);
  const put = (path: string, body: unknown = {}) =>
    http()
      .put(path)
      .set(ws.headers())
      .send(body as object);
  const errorType = (res: request.Response) => res.body.errors?.[0]?.type;
  // `sync: false` reads what is held, so a test says itself when the bank is asked.
  const lines = async (query: Record<string, unknown> = {}) =>
    (
      await get('/ledger/bank/transactions', {
        sync: 'false',
        ...query,
      }).expect(200)
    ).body;
  const balances = async (): Promise<Record<string, string>> => {
    const accounts = (await get('/ledger/accounts').expect(200)).body.data;
    return Object.fromEntries(
      accounts
        .filter((a: any) => a.own_balance !== '0.00')
        .map((a: any) => [a.code ?? a.name, a.own_balance]),
    );
  };
  const accountId = async (code: string): Promise<number> =>
    (await get('/ledger/accounts').expect(200)).body.data.find(
      (a: any) => a.code === code,
    ).id;

  beforeAll(async () => {
    app = await createTestApp();
    ws = await createTestWorkspace(app, { accounts: chart() });
    plaid = app.get(PLAID_CLIENT, { strict: false });
    jest
      .spyOn(plaid, 'linkTokenCreate')
      .mockImplementation(async (body: any) => ({
        data: { link_token: body.access_token ? 'link-repair' : 'link-new' },
      }));
    jest.spyOn(plaid, 'itemPublicTokenExchange').mockResolvedValue({
      data: { access_token: 'access-1', item_id: 'item-1' },
    });
    jest.spyOn(plaid, 'accountsGet').mockResolvedValue({
      data: { accounts: PLAID_ACCOUNTS, item: { institution_id: 'ins_1' } },
    });
    jest.spyOn(plaid, 'itemRemove').mockResolvedValue({ data: {} });
    jest
      .spyOn(plaid, 'transactionsSync')
      .mockImplementation(async (body: any) => {
        cursors.push(body.cursor);
        return { data: reads.shift() ?? NOTHING_NEW(body.cursor ?? 'c0') };
      });
  });

  afterAll(async () => {
    await dropOrganizations(app, [ws.workspace.organization_id]);
    await app.close();
  });

  it('starts with no bank accounts and no lines', async () => {
    expect((await get('/ledger/bank/accounts').expect(200)).body).toEqual({
      data: [],
    });
    expect(await lines()).toEqual({
      data: [],
      pagination: { total: 0, page: 1, page_size: 50 },
    });
    expect((await lines({ page: 3, page_size: 100000 })).pagination).toEqual({
      total: 0,
      page: 3,
      page_size: 500,
    });
  });

  it('answers a token that opens Plaid Link', async () => {
    const res = await post('/ledger/bank/plaid/link-token').expect(200);
    expect(res.body.data).toEqual({ link_token: 'link-new' });
    expect(plaid.linkTokenCreate.mock.calls[0][0].products).toEqual([
      'transactions',
    ]);
  });

  it('makes the deposit account and the card of a new connection, and not the loan', async () => {
    reads = [FIRST_READ];
    const res = await post('/ledger/bank/plaid/exchange', {
      public_token: 'public-1',
      institution_id: 'ins_1',
      institution_name: 'First Plains Bank',
    }).expect(200);

    expect(
      res.body.data.map((a: any) => [
        a.name,
        a.mask,
        a.account_type,
        a.bank_balance,
        a.source,
        a.confirmed_at,
      ]),
    ).toEqual([
      ['Operating Checking', '0000', 'bank', '12450.10', 'plaid', null],
      ['Fuel Card', '3333', 'card', '410.25', 'plaid', null],
    ]);
    [checking, card] = res.body.data;
    expect(checking.institution_name).toBe('First Plains Bank');
    expect(checking.connection.item_id).toBe('item-1');
    expect(checking.connection.last_synced_at).not.toBeNull();
    // Each has a ledger account of its own, of the right kind.
    expect([checking.account.account_type, card.account.account_type]).toEqual([
      'bank',
      'credit-card',
    ]);
    expect(checking.account.name).toBe(
      'First Plains Bank Operating Checking (0000)',
    );
    // The first read started with no cursor.
    expect(cursors[0]).toBeUndefined();
  });

  it('holds the lines of an account back until it is confirmed', async () => {
    expect((await lines()).pagination.total).toBe(0);

    const confirmed = await post(
      `/ledger/bank/accounts/${checking.id}/confirm`,
    ).expect(200);
    expect(confirmed.body.data.confirmed_at).not.toBeNull();

    const held = await lines();
    expect(
      held.data.map((l: any) => [
        l.posted_on,
        l.direction,
        l.amount,
        l.description,
        l.status,
        l.bank_account_name,
        l.bank_account_mask,
      ]),
    ).toEqual([
      [
        '2026-10-07',
        'inflow',
        '25310.44',
        'DEPOSIT NORTHSIDE HARDWARE',
        'uncategorized',
        'Operating Checking',
        '0000',
      ],
      [
        '2026-10-05',
        'outflow',
        '1840.00',
        'ACH DEBIT BASIN PUMP & SUPPLY',
        'uncategorized',
        'Operating Checking',
        '0000',
      ],
    ]);
    await post(`/ledger/bank/accounts/${card.id}/confirm`).expect(200);
    const all = await lines();
    // The pending line is not kept.
    expect(all.data.map((l: any) => l.description)).toEqual([
      'LOVES #442',
      'DEPOSIT NORTHSIDE HARDWARE',
      'ACH DEBIT BASIN PUMP & SUPPLY',
    ]);
    expect(all.data[0].counterparty).toBe("Love's");
    [ids.t3, ids.t2, ids.t1] = all.data.map((l: any) => l.id);
    // Nothing has posted.
    expect(await balances()).toEqual({});
  });

  it('refuses parts that do not add up to the line, and changes nothing', async () => {
    const res = await put(`/ledger/bank/transactions/${ids.t1}/categorize`, {
      parts: [
        { account_id: await accountId('6300'), amount: '1500.00' },
        { account_id: await accountId('6100'), amount: '300.00' },
      ],
    });
    expect(res.status).toBe(400);
    expect(errorType(res)).toBe('BANK_PARTS_NOT_BALANCED');
    expect(
      (await get(`/ledger/bank/transactions/${ids.t1}`).expect(200)).body.data
        .status,
    ).toBe('uncategorized');
    expect(await balances()).toEqual({});
  });

  it('refuses both parts and an exclusion, and neither', async () => {
    const both = await put(`/ledger/bank/transactions/${ids.t1}/categorize`, {
      parts: [{ account_id: await accountId('6300') }],
      exclusion_type: 'PERSONAL_EXPENSES',
    });
    expect(errorType(both)).toBe('BANK_CATEGORIZATION_ONE_KIND');
    const neither = await put(
      `/ledger/bank/transactions/${ids.t1}/categorize`,
      {},
    );
    expect(errorType(neither)).toBe('BANK_CATEGORIZATION_ONE_KIND');
  });

  it('splits money out over two accounts', async () => {
    const res = await put(`/ledger/bank/transactions/${ids.t1}/categorize`, {
      parts: [
        { account_id: await accountId('6300'), amount: '1500.00' },
        { account_id: await accountId('6100'), amount: '340.00' },
      ],
    }).expect(200);
    expect(res.body.data.status).toBe('split');
    expect(
      res.body.data.parts.map((p: any) => [p.account.code, p.amount]),
    ).toEqual([
      ['6300', '1500.00'],
      ['6100', '340.00'],
    ]);
    expect(await balances()).toEqual({
      [checking.account.name]: '-1840.00',
      '6300': '1500.00',
      '6100': '340.00',
    });
  });

  it('categorizes money in to an account named by a value of its metadata', async () => {
    const res = await put(`/ledger/bank/transactions/${ids.t2}/categorize`, {
      parts: [{ account_metadata: { key: 'ref', value: 'SALES_MAIN' } }],
    }).expect(200);
    expect(res.body.data.status).toBe('categorized');
    expect(
      res.body.data.parts.map((p: any) => [p.account.code, p.amount]),
    ).toEqual([['4000', '25310.44']]);
    expect(await balances()).toEqual({
      [checking.account.name]: '23470.44',
      '4000': '-25310.44',
      '6300': '1500.00',
      '6100': '340.00',
    });

    const unknown = await put(
      `/ledger/bank/transactions/${ids.t2}/categorize`,
      { parts: [{ account_metadata: { key: 'ref', value: 'NO_SUCH' } }] },
    );
    expect(unknown.status).toBe(404);
  });

  it("posts a card's purchase as a credit on what is owed", async () => {
    await put(`/ledger/bank/transactions/${ids.t3}/categorize`, {
      parts: [{ account_id: await accountId('6200') }],
    }).expect(200);
    const now = await balances();
    expect(now[card.account.name]).toBe('-96.31');
    expect(now['6200']).toBe('96.31');
  });

  it('shows the entry in the journal feed, dated the day of the line', async () => {
    const feed = (await get('/ledger/entries', { page_size: 50 }).expect(200))
      .body.data;
    const entry = feed.find(
      (e: any) => e.source_type === 'bank_line' && e.source_id === ids.t1,
    );
    expect(entry.posted_on).toBe('2026-10-05');
    expect(
      entry.entries.map((l: any) => [
        l.account.code ?? l.account.name,
        l.debit,
        l.credit,
      ]),
    ).toEqual([
      [checking.account.name, '0.00', '1840.00'],
      ['6300', '1500.00', '0.00'],
      ['6100', '340.00', '0.00'],
    ]);
  });

  it('replaces the entry when a line is categorized again, and an exclusion posts nothing', async () => {
    const res = await put(`/ledger/bank/transactions/${ids.t3}/categorize`, {
      exclusion_type: 'PERSONAL_EXPENSES',
    }).expect(200);
    expect([
      res.body.data.status,
      res.body.data.exclusion_type,
      res.body.data.parts,
    ]).toEqual(['excluded', 'PERSONAL_EXPENSES', []]);
    const now = await balances();
    expect(now[card.account.name]).toBeUndefined();
    expect(now['6200']).toBeUndefined();
  });

  it('takes the entry out when a line is uncategorized', async () => {
    const res = await put(
      `/ledger/bank/transactions/${ids.t1}/uncategorize`,
    ).expect(200);
    expect([res.body.data.status, res.body.data.parts]).toEqual([
      'uncategorized',
      [],
    ]);
    expect(await balances()).toEqual({
      [checking.account.name]: '25310.44',
      '4000': '-25310.44',
    });
  });

  it('shows the ledger balance beside what the bank says', async () => {
    const accounts = (await get('/ledger/bank/accounts').expect(200)).body.data;
    expect(
      accounts.map((a: any) => [a.name, a.ledger_balance, a.bank_balance]),
    ).toEqual([
      ['Operating Checking', '25310.44', '12450.10'],
      ['Fuel Card', '0.00', '410.25'],
    ]);
  });

  it('reads on from the cursor: a change reaches only a line still to deal with', async () => {
    reads = [SECOND_READ];
    const res = await post('/ledger/bank/sync').expect(200);
    expect(res.body.data).toEqual({ added: 1, changed: 1, removed: 0 });
    expect(cursors[cursors.length - 1]).toBe('c1');

    const all = await lines();
    expect(
      all.data.map((l: any) => [l.description, l.amount, l.status]),
    ).toEqual([
      ['WIRE FEE', '55.00', 'uncategorized'],
      ['LOVES #442', '96.31', 'excluded'],
      ['DEPOSIT NORTHSIDE HARDWARE', '25310.44', 'categorized'],
      ['ACH DEBIT BASIN PUMP & SUPPLY', '1850.00', 'uncategorized'],
    ]);
    ids.t5 = all.data[0].id;
  });

  it('filters by what is dealt with, direction, text, amount and account, and sorts by amount', async () => {
    const descriptions = async (query: Record<string, unknown>) =>
      (await lines(query)).data.map((l: any) => l.description);

    expect(await descriptions({ categorized: 'false' })).toEqual([
      'WIRE FEE',
      'ACH DEBIT BASIN PUMP & SUPPLY',
    ]);
    expect(await descriptions({ categorized: 'true' })).toEqual([
      'LOVES #442',
      'DEPOSIT NORTHSIDE HARDWARE',
    ]);
    expect(await descriptions({ direction: 'inflow' })).toEqual([
      'DEPOSIT NORTHSIDE HARDWARE',
    ]);
    expect(await descriptions({ q: 'basin' })).toEqual([
      'ACH DEBIT BASIN PUMP & SUPPLY',
    ]);
    expect(
      await descriptions({ amount_min: '90', amount_max: '2000' }),
    ).toEqual(['LOVES #442', 'ACH DEBIT BASIN PUMP & SUPPLY']);
    expect(await descriptions({ bank_account_ids: String(card.id) })).toEqual([
      'LOVES #442',
    ]);
    expect(
      await descriptions({ from: '2026-10-07', to: '2026-10-08' }),
    ).toEqual(['LOVES #442', 'DEPOSIT NORTHSIDE HARDWARE']);
    expect(await descriptions({ sort_by: 'amount', order: 'asc' })).toEqual([
      'WIRE FEE',
      'LOVES #442',
      'ACH DEBIT BASIN PUMP & SUPPLY',
      'DEPOSIT NORTHSIDE HARDWARE',
    ]);
    expect(
      (await lines({ page_size: 3, page: 2 })).data.map(
        (l: any) => l.description,
      ),
    ).toEqual(['ACH DEBIT BASIN PUMP & SUPPLY']);
  });

  it('categorizes several lines at once, or none of them', async () => {
    const fuel = await accountId('6200');
    const failed = await post('/ledger/bank/transactions/bulk-categorize', {
      lines: [
        { line_id: ids.t5, parts: [{ account_id: fuel }] },
        { line_id: ids.t1, parts: [{ account_id: checking.account.id }] },
      ],
    });
    expect(errorType(failed)).toBe('BANK_PART_OWN_ACCOUNT');
    expect((await lines({ categorized: 'false' })).pagination.total).toBe(2);

    const done = await post('/ledger/bank/transactions/bulk-categorize', {
      lines: [
        { line_id: ids.t5, parts: [{ account_id: fuel }] },
        { line_id: ids.t1, parts: [{ account_id: await accountId('6300') }] },
      ],
    }).expect(200);
    expect(done.body.data.map((l: any) => l.status)).toEqual([
      'categorized',
      'categorized',
    ]);
    // Checking: 25,310.44 in, 55.00 and 1,850.00 out.
    expect(await balances()).toEqual({
      [checking.account.name]: '23405.44',
      '4000': '-25310.44',
      '6200': '55.00',
      '6300': '1850.00',
    });

    await post('/ledger/bank/transactions/bulk-uncategorize', {
      line_ids: [ids.t5, ids.t1],
    }).expect(200);
    expect(await balances()).toEqual({
      [checking.account.name]: '25310.44',
      '4000': '-25310.44',
    });
  });

  it('keeps a memo on a line', async () => {
    const res = await put(`/ledger/bank/transactions/${ids.t5}/memo`, {
      memo: 'Wire to the pumper',
    }).expect(200);
    expect(res.body.data.memo).toBe('Wire to the pumper');
    expect(
      (
        await put(`/ledger/bank/transactions/${ids.t5}/memo`, {
          memo: null,
        }).expect(200)
      ).body.data.memo,
    ).toBeNull();
  });

  it('refuses a line dated in a closed period', async () => {
    await put('/ledger/settings', { locked_through: '2026-10-06' }).expect(200);
    const res = await put(`/ledger/bank/transactions/${ids.t1}/categorize`, {
      parts: [{ account_id: await accountId('6300') }],
    });
    expect(res.status).toBe(400);
    expect(errorType(res)).toBe('TRANSACTIONS_DATE_LOCKED');
    // A line after the closed day still goes.
    await put(`/ledger/bank/transactions/${ids.t5}/categorize`, {
      parts: [{ account_id: await accountId('6200') }],
    }).expect(200);
  });

  it('reads the bank again before a list when the last read is old', async () => {
    const before = cursors.length;
    await get('/ledger/bank/transactions').expect(200);
    // Read a moment ago: the bank is not asked.
    expect(cursors.length).toBe(before);

    await ws.rows('ext_bank_connections').then(async () => {
      const {
        TENANCY_DB_CONNECTION,
      } = require('../../src/modules/Tenancy/TenancyDB/TenancyDB.constants');
      const { inOrganization } = require('./harness');
      await inOrganization(
        app,
        ws.workspace.organization_id,
        ws.user.userId,
        async () => {
          const knex = app.get(TENANCY_DB_CONNECTION, { strict: false })();
          await knex('ext_bank_connections').update({
            lastSyncedAt: new Date(Date.now() - 11 * 60 * 1000),
          });
        },
      );
    });
    await get('/ledger/bank/transactions').expect(200);
    expect(cursors.length).toBe(before + 1);
    expect(cursors[cursors.length - 1]).toBe('c2');
  });

  it('opens Link to repair a connection, by its access', async () => {
    const res = await post('/ledger/bank/plaid/link-token', {
      item_id: 'item-1',
    }).expect(200);
    expect(res.body.data).toEqual({ link_token: 'link-repair' });
    await post('/ledger/bank/plaid/link-token', { item_id: 'item-9' }).expect(
      404,
    );
  });

  it('archives the accounts of a connection that is unlinked, and stops listing their lines', async () => {
    await post('/ledger/bank/plaid/items/item-1/unlink').expect(200);
    expect(plaid.itemRemove).toHaveBeenCalledWith({ access_token: 'access-1' });
    const accounts = (await get('/ledger/bank/accounts').expect(200)).body.data;
    expect(accounts.every((a: any) => a.archived_at !== null)).toBe(true);
    expect((await lines()).pagination.total).toBe(0);
    // What was categorized stays in the books.
    expect((await balances())['4000']).toBe('-25310.44');
  });

  it('needs a workspace, as every ledger route does', async () => {
    const res = await request(app.getHttpServer())
      .get('/ledger/bank/accounts')
      .set(ws.user.headers());
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});
