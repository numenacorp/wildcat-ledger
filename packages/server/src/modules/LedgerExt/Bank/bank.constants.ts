export const BANK_ERRORS = {
  BANK_ACCOUNT_NOT_FOUND: 'bank_account_not_found',
  BANK_LINE_NOT_FOUND: 'bank_line_not_found',
  BANK_CONNECTION_NOT_FOUND: 'bank_connection_not_found',
  /** The parts of a categorization do not add up to the line. */
  BANK_PARTS_NOT_BALANCED: 'BANK_PARTS_NOT_BALANCED',
  /** A part names its account both ways, or neither. */
  BANK_PART_ACCOUNT_NAMED_ONCE: 'BANK_PART_ACCOUNT_NAMED_ONCE',
  /** A categorization gives both parts and an exclusion, or neither. */
  BANK_CATEGORIZATION_ONE_KIND: 'BANK_CATEGORIZATION_ONE_KIND',
  /** A part goes to the line's own bank account. */
  BANK_PART_OWN_ACCOUNT: 'BANK_PART_OWN_ACCOUNT',
  /** The line's account is not confirmed, or is archived. */
  BANK_ACCOUNT_NOT_ACTIVE: 'BANK_ACCOUNT_NOT_ACTIVE',
  /** Plaid's keys are not set on this server. */
  PLAID_NOT_CONFIGURED: 'PLAID_NOT_CONFIGURED',
  /** Plaid refused a call. */
  PLAID_REFUSED: 'PLAID_REFUSED',
};

/** Bigcapital's name for the kind of document a categorized line posts as. */
export const BANK_LINE_REFERENCE = 'BankLine';

/** The most bank lines one page holds. */
export const BANK_LINES_MAX_PAGE_SIZE = 500;

/** The most lines one bulk categorize or uncategorize takes. */
export const BANK_BULK_MAX = 200;

/** The most parts of a split. */
export const BANK_SPLIT_MAX_PARTS = 20;

/**
 * A read of the bank lines first brings a connection up to date when its
 * last read of the bank is older than this.
 */
export const BANK_SYNC_STALE_MS = 10 * 60 * 1000;

/**
 * A bank takes a moment to hand over a new connection's first lines. The
 * exchange asks this many times, this far apart, before it answers.
 */
export const BANK_FIRST_SYNC_TRIES = 4;
export const BANK_FIRST_SYNC_WAIT_MS = 2000;

export const BANK_ACCOUNT_TYPES = ['bank', 'card'] as const;
export type BankAccountType = (typeof BANK_ACCOUNT_TYPES)[number];

export const BANK_LINE_STATUSES = [
  'uncategorized',
  'categorized',
  'split',
  'excluded',
] as const;
export type BankLineStatus = (typeof BANK_LINE_STATUSES)[number];

export const bankPaging = (query: {
  page?: string | number;
  pageSize?: string | number;
}) => ({
  page: Math.max(1, Number(query.page) || 1),
  pageSize: Math.min(
    Math.max(1, Number(query.pageSize) || 50),
    BANK_LINES_MAX_PAGE_SIZE,
  ),
});
