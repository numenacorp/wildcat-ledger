"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpenseTransfromer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const ExpenseCategory_transformer_1 = require("./ExpenseCategory.transformer");
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
class ExpenseTransfromer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedLandedCostAmount',
                'formattedAllocatedCostAmount',
                'formattedDate',
                'formattedCreatedAt',
                'formattedPublishedAt',
                'categories',
                'attachments',
                'branch',
            ];
        };
        this.formattedAmount = (expense) => {
            return this.formatNumber(expense.totalAmount, {
                currencyCode: expense.currencyCode,
            });
        };
        this.formattedLandedCostAmount = (expense) => {
            return this.formatNumber(expense.landedCostAmount, {
                currencyCode: expense.currencyCode,
            });
        };
        this.formattedAllocatedCostAmount = (expense) => {
            return this.formatNumber(expense.allocatedCostAmount, {
                currencyCode: expense.currencyCode,
            });
        };
        this.formattedDate = (expense) => {
            return this.formatDate(expense.paymentDate);
        };
        this.formattedCreatedAt = (expense) => {
            return this.formatDate(expense.createdAt);
        };
        this.categories = (expense) => {
            return this.item(expense.categories, new ExpenseCategory_transformer_1.ExpenseCategoryTransformer(), {
                currencyCode: expense.currencyCode,
            });
        };
        this.attachments = (expense) => {
            return this.item(expense.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
        this.formattedPublishedAt = (expense) => {
            return this.formatDate(expense.publishedAt);
        };
    }
}
exports.ExpenseTransfromer = ExpenseTransfromer;
//# sourceMappingURL=Expense.transformer.js.map