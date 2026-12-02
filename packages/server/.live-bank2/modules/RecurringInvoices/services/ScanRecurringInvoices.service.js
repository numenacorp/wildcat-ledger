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
var ScanRecurringInvoices_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScanRecurringInvoices = void 0;
const common_1 = require("@nestjs/common");
const TenantModel_1 = require("../../System/models/TenantModel");
const SystemUser_1 = require("../../System/models/SystemUser");
const UserTenant_model_1 = require("../../System/models/UserTenant.model");
const RecurringInvoicesQueue_service_1 = require("./RecurringInvoicesQueue.service");
let ScanRecurringInvoices = ScanRecurringInvoices_1 = class ScanRecurringInvoices {
    constructor(recurringInvoicesQueue, tenantModel, systemUserModel, userTenantModel) {
        this.recurringInvoicesQueue = recurringInvoicesQueue;
        this.tenantModel = tenantModel;
        this.systemUserModel = systemUserModel;
        this.userTenantModel = userTenantModel;
        this.logger = new common_1.Logger(ScanRecurringInvoices_1.name);
    }
    async scan() {
        const tenants = await this.tenantModel
            .query()
            .whereNotNull('initializedAt')
            .whereNotNull('seededAt')
            .where((builder) => {
            builder.where('isInactive', false).orWhereNull('isInactive');
        })
            .where((builder) => {
            builder.where('isDeleting', false).orWhereNull('isDeleting');
        });
        for (const tenant of tenants) {
            const user = await this.findTenantUser(tenant.id);
            if (!user) {
                this.logger.warn(`Skipping recurring invoices scan for tenant ${tenant.organizationId}: no active user.`);
                continue;
            }
            await this.recurringInvoicesQueue.enqueueTenant({
                organizationId: tenant.organizationId,
                userId: user.id,
            });
        }
    }
    async findTenantUser(tenantId) {
        const membership = await this.userTenantModel
            .query()
            .where('tenantId', tenantId)
            .orderByRaw("CASE WHEN role = 'owner' THEN 0 ELSE 1 END")
            .first();
        if (membership) {
            const user = await this.systemUserModel
                .query()
                .findById(membership.userId)
                .modify('active');
            if (user) {
                return user;
            }
        }
        return this.systemUserModel
            .query()
            .where('tenantId', tenantId)
            .modify('active')
            .orderBy('id', 'ASC')
            .first();
    }
};
exports.ScanRecurringInvoices = ScanRecurringInvoices;
exports.ScanRecurringInvoices = ScanRecurringInvoices = ScanRecurringInvoices_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __param(2, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __param(3, (0, common_1.Inject)(UserTenant_model_1.UserTenant.name)),
    __metadata("design:paramtypes", [RecurringInvoicesQueue_service_1.RecurringInvoicesQueue, Object, Object, Object])
], ScanRecurringInvoices);
//# sourceMappingURL=ScanRecurringInvoices.service.js.map