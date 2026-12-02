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
exports.RecurringInvoicesProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
const ScanRecurringInvoices_service_1 = require("../services/ScanRecurringInvoices.service");
const GenerateDueRecurringInvoices_service_1 = require("../commands/GenerateDueRecurringInvoices.service");
let RecurringInvoicesProcessor = class RecurringInvoicesProcessor extends bullmq_1.WorkerHost {
    constructor(clsService, scanRecurringInvoices, generateDueRecurringInvoices) {
        super();
        this.clsService = clsService;
        this.scanRecurringInvoices = scanRecurringInvoices;
        this.generateDueRecurringInvoices = generateDueRecurringInvoices;
    }
    async process(job) {
        if (job.name === RecurringInvoice_types_1.RECURRING_INVOICES_SCAN_JOB) {
            await this.scanRecurringInvoices.scan();
            return;
        }
        if (job.name === RecurringInvoice_types_1.RECURRING_INVOICES_PROCESS_TENANT_JOB) {
            const { organizationId, userId } = job.data;
            this.clsService.set('organizationId', organizationId);
            this.clsService.set('userId', userId);
            await this.generateDueRecurringInvoices.generateDueInvoices();
        }
    }
};
exports.RecurringInvoicesProcessor = RecurringInvoicesProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], RecurringInvoicesProcessor.prototype, "process", null);
exports.RecurringInvoicesProcessor = RecurringInvoicesProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: RecurringInvoice_types_1.RECURRING_INVOICES_QUEUE,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        ScanRecurringInvoices_service_1.ScanRecurringInvoices,
        GenerateDueRecurringInvoices_service_1.GenerateDueRecurringInvoices])
], RecurringInvoicesProcessor);
//# sourceMappingURL=RecurringInvoices.processor.js.map