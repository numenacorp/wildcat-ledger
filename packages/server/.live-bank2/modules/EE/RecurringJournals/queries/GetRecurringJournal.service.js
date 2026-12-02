"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetRecurringJournal = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../../Items/ServiceError");
const TransformerInjectable_service_1 = require("../../../Transformer/TransformerInjectable.service");
const RecurringJournal_1 = require("../models/RecurringJournal");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
const RecurringJournal_transformer_1 = require("./RecurringJournal.transformer");
let GetRecurringJournal = class GetRecurringJournal {
    constructor(transformer, recurringJournalModel) {
        this.transformer = transformer;
        this.recurringJournalModel = recurringJournalModel;
    }
    async getRecurringJournal(recurringJournalId) {
        const recurringJournal = await this.recurringJournalModel()
            .query()
            .findById(recurringJournalId)
            .withGraphFetched('entries.account')
            .withGraphFetched('entries.contact')
            .withGraphFetched('entries.branch')
            .withGraphFetched('entries.trackingCategories')
            .withGraphFetched('entries.trackingCategories.category')
            .withGraphFetched('entries.trackingCategories.option');
        if (!recurringJournal) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_NOT_FOUND);
        }
        return this.transformer.transform(recurringJournal, new RecurringJournal_transformer_1.RecurringJournalTransformer());
    }
};
exports.GetRecurringJournal = GetRecurringJournal;
exports.GetRecurringJournal = GetRecurringJournal = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(RecurringJournal_1.RecurringJournal.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetRecurringJournal);
//# sourceMappingURL=GetRecurringJournal.service.js.map