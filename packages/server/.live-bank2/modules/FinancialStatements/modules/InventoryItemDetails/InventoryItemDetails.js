"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryDetails = void 0;
const moment = require("moment");
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const Report_types_1 = require("../../types/Report.types");
const FinancialSheet_1 = require("../../common/FinancialSheet");
const deepdash_1 = require("../../../../utils/deepdash");
const fp_1 = require("../../../../common/fp");
const constant_1 = require("./constant");
class InventoryDetails extends FinancialSheet_1.FinancialSheet {
    constructor(filter, repository, i18n, meta) {
        super();
        this.adjustAmountMovement = (direction) => (amount) => {
            return direction === 'OUT' ? amount * -1 : amount;
        };
        this.mapAccumTransactionsRunningQuantity = (transactions) => {
            const initial = this.getNumberMeta(0);
            return transactions.reduce(([a, mapped], b) => {
                const total = a.runningQuantity.number + b.quantityMovement.number;
                const totalMeta = this.getNumberMeta(total, { excerptZero: false });
                const accum = { ...b, runningQuantity: totalMeta };
                return [accum, [...mapped, accum]];
            }, [{ runningQuantity: initial }, []])[1];
        };
        this.mapAccumTransactionsRunningValuation = (transactions) => {
            const initial = this.getNumberMeta(0);
            return transactions.reduce(([a, mapped], b) => {
                const adjustment = b.direction === 'OUT' ? -1 : 1;
                const total = a.runningValuation.number + b.cost.number * adjustment;
                const totalMeta = this.getNumberMeta(total, { excerptZero: false });
                const accum = { ...b, runningValuation: totalMeta };
                return [accum, [...mapped, accum]];
            }, [{ runningValuation: initial }, []])[1];
        };
        this.getTransactionTotal = (transaction) => {
            return transaction.quantity
                ? transaction.quantity * transaction.rate
                : transaction.rate;
        };
        this.itemTransactionMapper = (transaction) => {
            const total = this.getTransactionTotal(transaction);
            const amountMovement = this.adjustAmountMovement(transaction.direction);
            const quantityMovement = amountMovement(transaction.quantity);
            const cost = (0, lodash_1.get)(transaction, 'costLotAggregated.cost', 0);
            const profitMargin = total - cost;
            const value = transaction.direction === 'OUT' ? cost : total;
            const valueMovement = amountMovement(value);
            return {
                nodeType: constant_1.INodeTypes.TRANSACTION,
                date: this.getDateMeta(transaction.date),
                transactionType: transaction.transcationTypeFormatted
                    ? this.i18n.t(transaction.transcationTypeFormatted)
                    : '',
                transactionNumber: transaction?.meta?.transactionNumber,
                direction: transaction.direction,
                quantityMovement: this.getNumberMeta(quantityMovement),
                valueMovement: this.getNumberMeta(valueMovement),
                quantity: this.getNumberMeta(transaction.quantity),
                total: this.getNumberMeta(total),
                rate: this.getNumberMeta(transaction.rate),
                cost: this.getNumberMeta(cost),
                value: this.getNumberMeta(value),
                profitMargin: this.getNumberMeta(profitMargin),
                runningQuantity: this.getNumberMeta(0),
                runningValuation: this.getNumberMeta(0),
            };
        };
        this.repository = repository;
        this.query = filter;
        this.numberFormat = this.query.numberFormat;
        this.i18n = i18n;
        this.dateFormat = meta.dateFormat || Report_types_1.DEFAULT_REPORT_META.dateFormat;
    }
    getNumberMeta(number, settings) {
        return {
            formattedNumber: this.formatNumber(number, {
                excerptZero: true,
                money: false,
                ...settings,
            }),
            number: number,
        };
    }
    getTotalNumberMeta(number, settings) {
        return this.getNumberMeta(number, { excerptZero: false, ...settings });
    }
    getDateMeta(date) {
        return {
            formattedDate: moment(date).format(this.dateFormat),
            date: moment(date).toDate(),
        };
    }
    getInventoryTransactionsByItemId(itemId) {
        return (0, lodash_1.defaultTo)(this.repository.inventoryTransactionsByItemId.get(itemId.toString()), []);
    }
    getItemTransactions(item) {
        const transactions = this.getInventoryTransactionsByItemId(item.id);
        return (0, function_1.flow)((transactionsList) => transactionsList.map(this.itemTransactionMapper), this.mapAccumTransactionsRunningValuation, this.mapAccumTransactionsRunningQuantity)(transactions);
    }
    itemTransactionsMapper(item) {
        const transactions = this.getItemTransactions(item);
        const openingValuation = this.getItemOpeingValuation(item);
        const closingValuation = this.getItemClosingValuation(item, transactions, openingValuation);
        const hasTransactions = transactions.length > 0;
        const isItemHasOpeningBalance = this.isItemHasOpeningBalance(item.id);
        return (0, function_1.flow)((rows) => [...transactions, ...rows], (0, fp_1.when)((0, function_1.constant)(isItemHasOpeningBalance), (rows) => [openingValuation, ...rows]), (0, fp_1.when)((0, function_1.constant)(hasTransactions), (rows) => [...rows, closingValuation]))([]);
    }
    isItemHasOpeningBalance(itemId) {
        return !!this.repository.openingBalanceTransactionsByItemId.get(itemId);
    }
    getItemOpeingValuation(item) {
        const openingBalance = this.repository.openingBalanceTransactionsByItemId.get(item.id);
        const quantity = (0, lodash_1.defaultTo)((0, lodash_1.get)(openingBalance, 'quantity'), 0);
        const value = (0, lodash_1.defaultTo)((0, lodash_1.get)(openingBalance, 'value'), 0);
        return {
            nodeType: constant_1.INodeTypes.OPENING_ENTRY,
            date: this.getDateMeta(this.query.fromDate),
            quantity: this.getTotalNumberMeta(quantity),
            value: this.getTotalNumberMeta(value),
        };
    }
    getItemClosingValuation(item, transactions, openingValuation) {
        const value = (0, lodash_1.sumBy)(transactions, 'valueMovement.number');
        const quantity = (0, lodash_1.sumBy)(transactions, 'quantityMovement.number');
        const profitMargin = (0, lodash_1.sumBy)(transactions, 'profitMargin.number');
        const closingQuantity = quantity + openingValuation.quantity.number;
        const closingValue = value + openingValuation.value.number;
        return {
            nodeType: constant_1.INodeTypes.CLOSING_ENTRY,
            date: this.getDateMeta(this.query.toDate),
            quantity: this.getTotalNumberMeta(closingQuantity),
            value: this.getTotalNumberMeta(closingValue),
            profitMargin: this.getTotalNumberMeta(profitMargin),
        };
    }
    itemsNodeMapper(item) {
        return {
            id: item.id,
            name: item.name,
            code: item.code,
            nodeType: constant_1.INodeTypes.ITEM,
            children: this.itemTransactionsMapper(item),
        };
    }
    isNodeTypeEquals(nodeType, node) {
        return nodeType === node.nodeType;
    }
    isItemNodeHasTransactions(item) {
        return !!this.repository.inventoryTransactionsByItemId.get(item.id?.toString());
    }
    isFilterNode(item) {
        return (0, fp_1.ifElse)((node) => this.isNodeTypeEquals(constant_1.INodeTypes.ITEM, node), (node) => this.isItemNodeHasTransactions(node), (0, function_1.constant)(true))(item);
    }
    filterItemsNodes(items) {
        const filtered = (0, deepdash_1.filterDeep)(items, this.isFilterNode.bind(this), constant_1.MAP_CONFIG);
        return (0, lodash_1.defaultTo)(filtered, []);
    }
    itemsNodes(items) {
        return (0, function_1.flow)((nodes) => nodes.map(this.itemsNodeMapper.bind(this)), (nodes) => this.filterItemsNodes(nodes))(items);
    }
    reportData() {
        return this.itemsNodes(this.repository.items);
    }
}
exports.InventoryDetails = InventoryDetails;
//# sourceMappingURL=InventoryItemDetails.js.map