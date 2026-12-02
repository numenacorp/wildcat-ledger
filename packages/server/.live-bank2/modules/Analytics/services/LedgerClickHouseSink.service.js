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
exports.LedgerClickHouseSink = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const nestjs_cls_1 = require("nestjs-cls");
const Analytics_constants_1 = require("../Analytics.constants");
const LedgerAnalyticsDirtySet_service_1 = require("./LedgerAnalyticsDirtySet.service");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
const ClickHouseSchema_service_1 = require("./ClickHouseSchema.service");
let LedgerClickHouseSink = class LedgerClickHouseSink {
    constructor(syncQueue, dirtySet, cls, schemaService) {
        this.syncQueue = syncQueue;
        this.dirtySet = dirtySet;
        this.cls = cls;
        this.schemaService = schemaService;
    }
    onLedgerCommitted(ledger) {
        const organizationId = this.cls.get('organizationId');
        if (!organizationId)
            return;
        const deltas = ledger
            .getEntries()
            .filter((entry) => Boolean(entry.credit || entry.debit) &&
            entry.accountId &&
            entry.basis !== AccountingBasis_1.AccountingBasis.Cash)
            .map((entry) => ({
            accountId: entry.accountId,
            credit: entry.credit,
            debit: entry.debit,
        }));
        this.enqueue({
            organizationId,
            deltas,
            accountIds: this.uniqAccountIds(deltas),
        });
    }
    onLedgerDeleted(deletedEntries) {
        const organizationId = this.cls.get('organizationId');
        if (!organizationId)
            return;
        const deltas = deletedEntries
            .filter((entry) => Boolean(entry.credit || entry.debit) &&
            entry.accountId &&
            entry.basis !== AccountingBasis_1.AccountingBasis.Cash)
            .map((entry) => ({
            accountId: entry.accountId,
            credit: entry.credit ? -entry.credit : 0,
            debit: entry.debit ? -entry.debit : 0,
        }));
        this.enqueue({
            organizationId,
            deltas,
            accountIds: this.uniqAccountIds(deltas),
        });
    }
    enqueue(payload) {
        if (payload.deltas.length === 0)
            return;
        if (this.schemaService && !this.schemaService.isEnabled())
            return;
        this.syncQueue
            .add('sync-ledger', payload, {
            attempts: 5,
            backoff: { type: 'exponential', delay: 2000 },
            removeOnComplete: true,
        })
            .catch(() => {
            this.dirtySet.mark(payload.organizationId);
        });
    }
    uniqAccountIds(deltas) {
        return Array.from(new Set(deltas.map((d) => d.accountId)));
    }
};
exports.LedgerClickHouseSink = LedgerClickHouseSink;
exports.LedgerClickHouseSink = LedgerClickHouseSink = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)(Analytics_constants_1.LedgerAnalyticsSyncQueue)),
    __param(3, (0, common_1.Optional)()),
    __metadata("design:paramtypes", [bullmq_2.Queue,
        LedgerAnalyticsDirtySet_service_1.LedgerAnalyticsDirtySet,
        nestjs_cls_1.ClsService,
        ClickHouseSchema_service_1.ClickHouseSchemaService])
], LedgerClickHouseSink);
//# sourceMappingURL=LedgerClickHouseSink.service.js.map