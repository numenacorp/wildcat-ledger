"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONFIG = exports.mergeLocatedWithBillEntries = exports.ERRORS = void 0;
const transform_to_key_1 = require("../../../utils/transform-to-key");
exports.ERRORS = {
    COST_TYPE_UNDEFINED: 'COST_TYPE_UNDEFINED',
    LANDED_COST_ITEMS_IDS_NOT_FOUND: 'LANDED_COST_ITEMS_IDS_NOT_FOUND',
    COST_TRANSACTION_HAS_NO_ENOUGH_TO_LOCATE: 'COST_TRANSACTION_HAS_NO_ENOUGH_TO_LOCATE',
    BILL_LANDED_COST_NOT_FOUND: 'BILL_LANDED_COST_NOT_FOUND',
    COST_ENTRY_ID_NOT_FOUND: 'COST_ENTRY_ID_NOT_FOUND',
    LANDED_COST_TRANSACTION_NOT_FOUND: 'LANDED_COST_TRANSACTION_NOT_FOUND',
    LANDED_COST_ENTRY_NOT_FOUND: 'LANDED_COST_ENTRY_NOT_FOUND',
    COST_AMOUNT_BIGGER_THAN_UNALLOCATED_AMOUNT: 'COST_AMOUNT_BIGGER_THAN_UNALLOCATED_AMOUNT',
    ALLOCATE_COST_SHOULD_NOT_BE_BILL: 'ALLOCATE_COST_SHOULD_NOT_BE_BILL',
    LANDED_COST_FEATURE_NOT_ENABLED: 'LANDED_COST_FEATURE_NOT_ENABLED',
    BILL_HAS_ASSOCIATED_LANDED_COSTS: 'BILL_HAS_ASSOCIATED_LANDED_COSTS',
    LANDED_COST_ENTRIES_SHOULD_BE_INVENTORY_ITEMS: 'LANDED_COST_ENTRIES_SHOULD_BE_INVENTORY_ITEMS',
};
const mergeLocatedWithBillEntries = (locatedEntries, billEntries) => {
    const billEntriesByEntryId = (0, transform_to_key_1.transformToMap)(billEntries, 'id');
    return locatedEntries.map((entry) => ({
        ...entry,
        entry: billEntriesByEntryId.get(entry.entryId),
    }));
};
exports.mergeLocatedWithBillEntries = mergeLocatedWithBillEntries;
exports.CONFIG = {
    COST_TYPES: {
        Expense: {
            entries: 'categories',
        },
        Bill: {
            entries: 'entries',
        },
    },
};
//# sourceMappingURL=utils.js.map