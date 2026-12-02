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
exports.DeleteManualJournalService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ManualJournal_1 = require("../models/ManualJournal");
const ManualJournalEntry_1 = require("../models/ManualJournalEntry");
const events_1 = require("../../../common/events/events");
let DeleteManualJournalService = class DeleteManualJournalService {
    constructor(eventPublisher, uow, manualJournalModel, manualJournalEntryModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.manualJournalModel = manualJournalModel;
        this.manualJournalEntryModel = manualJournalEntryModel;
        this.deleteManualJournal = async (manualJournalId, trx) => {
            const oldManualJournal = await this.manualJournalModel()
                .query()
                .findById(manualJournalId)
                .throwIfNotFound();
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.manualJournals.onDeleting, {
                    oldManualJournal,
                    trx,
                });
                await this.manualJournalEntryModel()
                    .query(trx)
                    .where('manualJournalId', manualJournalId)
                    .delete();
                await this.manualJournalModel()
                    .query(trx)
                    .findById(manualJournalId)
                    .delete();
                await this.eventPublisher.emitAsync(events_1.events.manualJournals.onDeleted, {
                    manualJournalId,
                    oldManualJournal,
                    trx,
                });
                return { oldManualJournal };
            }, trx);
        };
    }
};
exports.DeleteManualJournalService = DeleteManualJournalService;
exports.DeleteManualJournalService = DeleteManualJournalService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __param(3, (0, common_1.Inject)(ManualJournalEntry_1.ManualJournalEntry.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], DeleteManualJournalService);
//# sourceMappingURL=DeleteManualJournal.service.js.map