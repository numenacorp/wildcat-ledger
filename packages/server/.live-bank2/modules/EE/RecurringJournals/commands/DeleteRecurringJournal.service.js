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
exports.DeleteRecurringJournal = void 0;
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../../Tenancy/TenancyDB/UnitOfWork.service");
const RecurringJournal_1 = require("../models/RecurringJournal");
let DeleteRecurringJournal = class DeleteRecurringJournal {
    constructor(uow, recurringJournalModel) {
        this.uow = uow;
        this.recurringJournalModel = recurringJournalModel;
    }
    async deleteRecurringJournal(recurringJournalId) {
        const recurringJournal = await this.recurringJournalModel()
            .query()
            .findById(recurringJournalId)
            .throwIfNotFound();
        await this.uow.withTransaction(async (trx) => {
            await recurringJournal.$relatedQuery('entries', trx).delete();
            await recurringJournal.$query(trx).delete();
        });
    }
};
exports.DeleteRecurringJournal = DeleteRecurringJournal;
exports.DeleteRecurringJournal = DeleteRecurringJournal = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(RecurringJournal_1.RecurringJournal.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork, Function])
], DeleteRecurringJournal);
//# sourceMappingURL=DeleteRecurringJournal.service.js.map