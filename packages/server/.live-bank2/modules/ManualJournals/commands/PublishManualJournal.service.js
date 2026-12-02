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
exports.PublishManualJournal = void 0;
const moment = require("moment");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const CommandManualJournalValidators_service_1 = require("./CommandManualJournalValidators.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ManualJournal_1 = require("../models/ManualJournal");
const events_1 = require("../../../common/events/events");
let PublishManualJournal = class PublishManualJournal {
    constructor(eventPublisher, uow, validator, manualJournalModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.validator = validator;
        this.manualJournalModel = manualJournalModel;
    }
    async validate(manualJournalId, trx) {
        const oldManualJournal = await this.manualJournalModel()
            .query(trx)
            .findById(manualJournalId)
            .forUpdate()
            .throwIfNotFound();
        this.validator.validateManualJournalIsNotPublished(oldManualJournal);
        return oldManualJournal;
    }
    async publishManualJournal(manualJournalId) {
        return this.uow.withTransaction(async (trx) => {
            const oldManualJournal = await this.validate(manualJournalId, trx);
            await this.eventPublisher.emitAsync(events_1.events.manualJournals.onPublishing, {
                oldManualJournal,
                trx,
            });
            await this.manualJournalModel()
                .query(trx)
                .findById(manualJournalId)
                .patch({
                publishedAt: moment().toMySqlDateTime(),
            });
            const manualJournal = await this.manualJournalModel()
                .query(trx)
                .findById(manualJournalId)
                .withGraphFetched('entries');
            await this.eventPublisher.emitAsync(events_1.events.manualJournals.onPublished, {
                manualJournal,
                oldManualJournal,
                trx,
            });
        });
    }
};
exports.PublishManualJournal = PublishManualJournal;
exports.PublishManualJournal = PublishManualJournal = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandManualJournalValidators_service_1.CommandManualJournalValidators, Function])
], PublishManualJournal);
//# sourceMappingURL=PublishManualJournal.service.js.map