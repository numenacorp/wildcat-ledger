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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalsApplication = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const CreateRecurringJournal_service_1 = require("./commands/CreateRecurringJournal.service");
const EditRecurringJournal_service_1 = require("./commands/EditRecurringJournal.service");
const DeleteRecurringJournal_service_1 = require("./commands/DeleteRecurringJournal.service");
const PauseRecurringJournal_service_1 = require("./commands/PauseRecurringJournal.service");
const ResumeRecurringJournal_service_1 = require("./commands/ResumeRecurringJournal.service");
const GenerateRecurringJournal_service_1 = require("./commands/GenerateRecurringJournal.service");
const GetRecurringJournals_service_1 = require("./queries/GetRecurringJournals.service");
const GetRecurringJournal_service_1 = require("./queries/GetRecurringJournal.service");
const GetRecurringJournalJournals_service_1 = require("./queries/GetRecurringJournalJournals.service");
const RecurringJournalsQueue_service_1 = require("./services/RecurringJournalsQueue.service");
let RecurringJournalsApplication = class RecurringJournalsApplication {
    constructor(createRecurringJournalService, editRecurringJournalService, deleteRecurringJournalService, pauseRecurringJournalService, resumeRecurringJournalService, generateRecurringJournalService, getRecurringJournalsService, getRecurringJournalService, getRecurringJournalJournalsService, recurringJournalsQueue, tenancyContext) {
        this.createRecurringJournalService = createRecurringJournalService;
        this.editRecurringJournalService = editRecurringJournalService;
        this.deleteRecurringJournalService = deleteRecurringJournalService;
        this.pauseRecurringJournalService = pauseRecurringJournalService;
        this.resumeRecurringJournalService = resumeRecurringJournalService;
        this.generateRecurringJournalService = generateRecurringJournalService;
        this.getRecurringJournalsService = getRecurringJournalsService;
        this.getRecurringJournalService = getRecurringJournalService;
        this.getRecurringJournalJournalsService = getRecurringJournalJournalsService;
        this.recurringJournalsQueue = recurringJournalsQueue;
        this.tenancyContext = tenancyContext;
    }
    async createRecurringJournal(recurringJournalDTO) {
        const recurringJournal = await this.createRecurringJournalService.createRecurringJournal(recurringJournalDTO);
        await this.enqueueImmediateRun();
        return recurringJournal;
    }
    async editRecurringJournal(recurringJournalId, recurringJournalDTO) {
        const recurringJournal = await this.editRecurringJournalService.editRecurringJournal(recurringJournalId, recurringJournalDTO);
        await this.enqueueImmediateRun();
        return recurringJournal;
    }
    deleteRecurringJournal(recurringJournalId) {
        return this.deleteRecurringJournalService.deleteRecurringJournal(recurringJournalId);
    }
    pauseRecurringJournal(recurringJournalId) {
        return this.pauseRecurringJournalService.pauseRecurringJournal(recurringJournalId);
    }
    async resumeRecurringJournal(recurringJournalId) {
        const recurringJournal = await this.resumeRecurringJournalService.resumeRecurringJournal(recurringJournalId);
        await this.enqueueImmediateRun();
        return recurringJournal;
    }
    generateNow(recurringJournalId) {
        return this.generateRecurringJournalService.generateNow(recurringJournalId);
    }
    getRecurringJournals(filterDTO) {
        return this.getRecurringJournalsService.getRecurringJournals(filterDTO);
    }
    getRecurringJournal(recurringJournalId) {
        return this.getRecurringJournalService.getRecurringJournal(recurringJournalId);
    }
    getRecurringJournalJournals(recurringJournalId, query) {
        return this.getRecurringJournalJournalsService.getRecurringJournalJournals(recurringJournalId, query);
    }
    async enqueueImmediateRun() {
        try {
            const payload = await this.tenancyContext.getTenantJobPayload();
            await this.recurringJournalsQueue.enqueueTenant(payload);
        }
        catch (_error) {
        }
    }
};
exports.RecurringJournalsApplication = RecurringJournalsApplication;
exports.RecurringJournalsApplication = RecurringJournalsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateRecurringJournal_service_1.CreateRecurringJournal,
        EditRecurringJournal_service_1.EditRecurringJournal,
        DeleteRecurringJournal_service_1.DeleteRecurringJournal,
        PauseRecurringJournal_service_1.PauseRecurringJournal,
        ResumeRecurringJournal_service_1.ResumeRecurringJournal,
        GenerateRecurringJournal_service_1.GenerateRecurringJournal,
        GetRecurringJournals_service_1.GetRecurringJournals,
        GetRecurringJournal_service_1.GetRecurringJournal,
        GetRecurringJournalJournals_service_1.GetRecurringJournalJournals,
        RecurringJournalsQueue_service_1.RecurringJournalsQueue,
        TenancyContext_service_1.TenancyContext])
], RecurringJournalsApplication);
//# sourceMappingURL=RecurringJournals.application.js.map