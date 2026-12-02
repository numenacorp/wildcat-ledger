"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualJournalTransfromer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const Attachment_transformer_1 = require("../../Attachments/Attachment.transformer");
class ManualJournalTransfromer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedDate',
                'formattedPublishedAt',
                'formattedCreatedAt',
                'attachments',
            ];
        };
        this.formattedAmount = (manualJorunal) => {
            return this.formatNumber(manualJorunal.amount, {
                currencyCode: manualJorunal.currencyCode,
            });
        };
        this.formattedDate = (manualJorunal) => {
            return this.formatDate(manualJorunal.date);
        };
        this.formattedCreatedAt = (manualJorunal) => {
            return this.formatDate(manualJorunal.createdAt);
        };
        this.formattedPublishedAt = (manualJorunal) => {
            return this.formatDate(manualJorunal.publishedAt);
        };
        this.attachments = (manualJorunal) => {
            return this.item(manualJorunal.attachments, new Attachment_transformer_1.AttachmentTransformer());
        };
    }
}
exports.ManualJournalTransfromer = ManualJournalTransfromer;
//# sourceMappingURL=ManualJournalTransformer.js.map