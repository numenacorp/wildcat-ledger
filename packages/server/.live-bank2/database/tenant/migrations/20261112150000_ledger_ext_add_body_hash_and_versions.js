"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const VERSIONED = [
    'ext_trade_documents',
    'ext_payments',
    'ext_documents',
    'ext_account_tree',
    'ext_fixed_assets',
    'ext_parties',
];
exports.up = async function (knex) {
    await knex.schema.alterTable('ext_external_ids', (table) => {
        table.string('body_hash', 64).nullable();
    });
    for (const name of VERSIONED) {
        await knex.schema.alterTable(name, (table) => {
            table.integer('version').unsigned().notNullable().defaultTo(1);
        });
    }
};
exports.down = async function (knex) {
    for (const name of VERSIONED) {
        await knex.schema.alterTable(name, (table) => {
            table.dropColumn('version');
        });
    }
    await knex.schema.alterTable('ext_external_ids', (table) => {
        table.dropColumn('body_hash');
    });
};
//# sourceMappingURL=20261112150000_ledger_ext_add_body_hash_and_versions.js.map