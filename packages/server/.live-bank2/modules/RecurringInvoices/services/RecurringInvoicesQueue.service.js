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
exports.RecurringInvoicesQueue = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
let RecurringInvoicesQueue = class RecurringInvoicesQueue {
    constructor(queue) {
        this.queue = queue;
    }
    async registerScan() {
        await this.queue.add(RecurringInvoice_types_1.RECURRING_INVOICES_SCAN_JOB, {}, {
            repeat: { pattern: '*/10 * * * *' },
            removeOnComplete: true,
            removeOnFail: true,
        });
    }
    async enqueueTenant(payload) {
        const bucket = Math.floor(Date.now() / 60000);
        await this.queue.add(RecurringInvoice_types_1.RECURRING_INVOICES_PROCESS_TENANT_JOB, payload, {
            jobId: `recurring-invoices-${payload.organizationId}-${bucket}`,
            removeOnComplete: true,
            removeOnFail: true,
            attempts: 3,
            backoff: { type: 'exponential', delay: 5000 },
        });
    }
};
exports.RecurringInvoicesQueue = RecurringInvoicesQueue;
exports.RecurringInvoicesQueue = RecurringInvoicesQueue = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)(RecurringInvoice_types_1.RECURRING_INVOICES_QUEUE)),
    __metadata("design:paramtypes", [bullmq_2.Queue])
], RecurringInvoicesQueue);
//# sourceMappingURL=RecurringInvoicesQueue.service.js.map