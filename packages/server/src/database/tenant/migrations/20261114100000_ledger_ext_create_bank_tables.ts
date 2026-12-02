/**
 * Creates the tables of the bank feed in the ledger extension: connections
 * to a bank through Plaid, the bank accounts they bring, the lines on those
 * accounts, and what each line was categorized to. All are the extension's
 * own records; a categorized line's ledger rows are written through
 * Bigcapital's ledger.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  // One login at one institution. `sync_cursor` is where the next read of
  // its transactions starts from.
  await knex.schema.createTable('ext_bank_connections', (table) => {
    table.increments();
    table.string('plaid_item_id', 255).notNullable();
    table.text('access_token').notNullable();
    table.string('institution_id', 255).nullable();
    table.string('institution_name', 255).nullable();
    table.text('sync_cursor').nullable();
    table.dateTime('last_synced_at').nullable();
    table.dateTime('needs_repair_at').nullable();
    table.string('error_code', 255).nullable();
    table.dateTime('removed_at').nullable();
    table.timestamps();

    table.unique(['plaid_item_id'], {
      indexName: 'ext_bank_connections_item_unique',
    });
  });

  // `account_id` is the ledger account the bank account's lines post to.
  // Lines are held back until the account is confirmed.
  await knex.schema.createTable('ext_bank_accounts', (table) => {
    table.increments();
    table.integer('connection_id').unsigned().nullable();
    table.string('plaid_account_id', 255).nullable();
    table.string('name', 255).notNullable();
    table.string('mask', 20).nullable();
    table.string('institution_name', 255).nullable();
    table.string('account_type', 20).notNullable();
    table.integer('account_id').unsigned().notNullable();
    table.decimal('bank_balance', 15, 3).nullable();
    table.dateTime('bank_balance_at').nullable();
    table.dateTime('confirmed_at').nullable();
    table.dateTime('excluded_at').nullable();
    table.dateTime('archived_at').nullable();
    table.timestamps();

    table.unique(['plaid_account_id'], {
      indexName: 'ext_bank_accounts_plaid_unique',
    });
    table.index(['connection_id'], 'ext_bank_accounts_connection_index');
  });

  // `amount` is signed: money into the account is positive.
  await knex.schema.createTable('ext_bank_lines', (table) => {
    table.increments();
    table.integer('bank_account_id').unsigned().notNullable();
    table.string('plaid_transaction_id', 255).nullable();
    table.string('posted_on', 10).notNullable();
    table.decimal('amount', 15, 3).notNullable();
    table.string('description', 1000).nullable();
    table.string('counterparty', 255).nullable();
    table.text('memo').nullable();
    table.string('status', 20).notNullable().defaultTo('uncategorized');
    table.string('exclusion_type', 60).nullable();
    table.dateTime('categorized_at').nullable();
    table.dateTime('removed_at').nullable();
    table.timestamps();

    table.unique(['plaid_transaction_id'], {
      indexName: 'ext_bank_lines_plaid_unique',
    });
    table.index(
      ['bank_account_id', 'posted_on'],
      'ext_bank_lines_account_day_index',
    );
    table.index(['status', 'posted_on'], 'ext_bank_lines_status_day_index');
  });

  // The accounts a categorized line went to: one row, or several for a split.
  await knex.schema.createTable('ext_bank_line_parts', (table) => {
    table.increments();
    table.integer('line_id').unsigned().notNullable();
    table.integer('position').unsigned().notNullable();
    table.integer('account_id').unsigned().notNullable();
    table.decimal('amount', 15, 3).notNullable();

    table.index(['line_id'], 'ext_bank_line_parts_line_index');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('ext_bank_line_parts');
  await knex.schema.dropTableIfExists('ext_bank_lines');
  await knex.schema.dropTableIfExists('ext_bank_accounts');
  await knex.schema.dropTableIfExists('ext_bank_connections');
};
