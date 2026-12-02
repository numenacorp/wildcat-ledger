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
var RecurringInvoicesBootstrap_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringInvoicesBootstrap = void 0;
const common_1 = require("@nestjs/common");
const RecurringInvoicesQueue_service_1 = require("./RecurringInvoicesQueue.service");
let RecurringInvoicesBootstrap = RecurringInvoicesBootstrap_1 = class RecurringInvoicesBootstrap {
    constructor(recurringInvoicesQueue) {
        this.recurringInvoicesQueue = recurringInvoicesQueue;
        this.logger = new common_1.Logger(RecurringInvoicesBootstrap_1.name);
    }
    async onApplicationBootstrap() {
        try {
            await this.recurringInvoicesQueue.registerScan();
        }
        catch (error) {
            this.logger.error('Failed to register recurring invoices scan job', error instanceof Error ? error.stack : String(error));
        }
    }
};
exports.RecurringInvoicesBootstrap = RecurringInvoicesBootstrap;
exports.RecurringInvoicesBootstrap = RecurringInvoicesBootstrap = RecurringInvoicesBootstrap_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [RecurringInvoicesQueue_service_1.RecurringInvoicesQueue])
], RecurringInvoicesBootstrap);
//# sourceMappingURL=RecurringInvoicesBootstrap.service.js.map