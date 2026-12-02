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
exports.RecurringInvoicesApplication = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const CreateRecurringInvoice_service_1 = require("./commands/CreateRecurringInvoice.service");
const EditRecurringInvoice_service_1 = require("./commands/EditRecurringInvoice.service");
const DeleteRecurringInvoice_service_1 = require("./commands/DeleteRecurringInvoice.service");
const PauseRecurringInvoice_service_1 = require("./commands/PauseRecurringInvoice.service");
const ResumeRecurringInvoice_service_1 = require("./commands/ResumeRecurringInvoice.service");
const GenerateRecurringInvoice_service_1 = require("./commands/GenerateRecurringInvoice.service");
const GetRecurringInvoices_service_1 = require("./queries/GetRecurringInvoices.service");
const GetRecurringInvoice_service_1 = require("./queries/GetRecurringInvoice.service");
const GetRecurringInvoiceInvoices_service_1 = require("./queries/GetRecurringInvoiceInvoices.service");
const GetRecurringInvoiceState_service_1 = require("./queries/GetRecurringInvoiceState.service");
const RecurringInvoicesQueue_service_1 = require("./services/RecurringInvoicesQueue.service");
let RecurringInvoicesApplication = class RecurringInvoicesApplication {
    constructor(createRecurringInvoiceService, editRecurringInvoiceService, deleteRecurringInvoiceService, pauseRecurringInvoiceService, resumeRecurringInvoiceService, generateRecurringInvoiceService, getRecurringInvoicesService, getRecurringInvoiceService, getRecurringInvoiceInvoicesService, getRecurringInvoiceStateService, recurringInvoicesQueue, tenancyContext) {
        this.createRecurringInvoiceService = createRecurringInvoiceService;
        this.editRecurringInvoiceService = editRecurringInvoiceService;
        this.deleteRecurringInvoiceService = deleteRecurringInvoiceService;
        this.pauseRecurringInvoiceService = pauseRecurringInvoiceService;
        this.resumeRecurringInvoiceService = resumeRecurringInvoiceService;
        this.generateRecurringInvoiceService = generateRecurringInvoiceService;
        this.getRecurringInvoicesService = getRecurringInvoicesService;
        this.getRecurringInvoiceService = getRecurringInvoiceService;
        this.getRecurringInvoiceInvoicesService = getRecurringInvoiceInvoicesService;
        this.getRecurringInvoiceStateService = getRecurringInvoiceStateService;
        this.recurringInvoicesQueue = recurringInvoicesQueue;
        this.tenancyContext = tenancyContext;
    }
    async createRecurringInvoice(recurringInvoiceDTO) {
        const recurringInvoice = await this.createRecurringInvoiceService.createRecurringInvoice(recurringInvoiceDTO);
        await this.enqueueImmediateRun();
        return recurringInvoice;
    }
    async editRecurringInvoice(recurringInvoiceId, recurringInvoiceDTO) {
        const recurringInvoice = await this.editRecurringInvoiceService.editRecurringInvoice(recurringInvoiceId, recurringInvoiceDTO);
        await this.enqueueImmediateRun();
        return recurringInvoice;
    }
    deleteRecurringInvoice(recurringInvoiceId) {
        return this.deleteRecurringInvoiceService.deleteRecurringInvoice(recurringInvoiceId);
    }
    pauseRecurringInvoice(recurringInvoiceId) {
        return this.pauseRecurringInvoiceService.pauseRecurringInvoice(recurringInvoiceId);
    }
    async resumeRecurringInvoice(recurringInvoiceId) {
        const recurringInvoice = await this.resumeRecurringInvoiceService.resumeRecurringInvoice(recurringInvoiceId);
        await this.enqueueImmediateRun();
        return recurringInvoice;
    }
    generateNow(recurringInvoiceId) {
        return this.generateRecurringInvoiceService.generateNow(recurringInvoiceId);
    }
    getRecurringInvoices(filterDTO) {
        return this.getRecurringInvoicesService.getRecurringInvoices(filterDTO);
    }
    getRecurringInvoice(recurringInvoiceId) {
        return this.getRecurringInvoiceService.getRecurringInvoice(recurringInvoiceId);
    }
    getRecurringInvoiceInvoices(recurringInvoiceId, query) {
        return this.getRecurringInvoiceInvoicesService.getRecurringInvoiceInvoices(recurringInvoiceId, query);
    }
    getRecurringInvoiceState() {
        return this.getRecurringInvoiceStateService.getRecurringInvoiceState();
    }
    async enqueueImmediateRun() {
        try {
            const payload = await this.tenancyContext.getTenantJobPayload();
            await this.recurringInvoicesQueue.enqueueTenant(payload);
        }
        catch (_error) {
        }
    }
};
exports.RecurringInvoicesApplication = RecurringInvoicesApplication;
exports.RecurringInvoicesApplication = RecurringInvoicesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateRecurringInvoice_service_1.CreateRecurringInvoice,
        EditRecurringInvoice_service_1.EditRecurringInvoice,
        DeleteRecurringInvoice_service_1.DeleteRecurringInvoice,
        PauseRecurringInvoice_service_1.PauseRecurringInvoice,
        ResumeRecurringInvoice_service_1.ResumeRecurringInvoice,
        GenerateRecurringInvoice_service_1.GenerateRecurringInvoice,
        GetRecurringInvoices_service_1.GetRecurringInvoices,
        GetRecurringInvoice_service_1.GetRecurringInvoice,
        GetRecurringInvoiceInvoices_service_1.GetRecurringInvoiceInvoices,
        GetRecurringInvoiceState_service_1.GetRecurringInvoiceState,
        RecurringInvoicesQueue_service_1.RecurringInvoicesQueue,
        TenancyContext_service_1.TenancyContext])
], RecurringInvoicesApplication);
//# sourceMappingURL=RecurringInvoices.application.js.map