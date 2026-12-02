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
exports.ExtLockService = exports.LOCK_ERRORS = exports.LOCK_REASON_MAX_LENGTH = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const CommandTransactionsLockingService_1 = require("../../TransactionsLocking/commands/CommandTransactionsLockingService");
const TransactionsLockingRepository_1 = require("../../TransactionsLocking/TransactionsLockingRepository");
const TransactionsLocking_types_1 = require("../../TransactionsLocking/types/TransactionsLocking.types");
const constants_1 = require("../../TransactionsLocking/constants");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExtSettings_service_1 = require("../common/ExtSettings.service");
const ExtServiceLocator_service_1 = require("../common/ExtServiceLocator.service");
const timestamps_1 = require("../common/timestamps");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LOCKED_THROUGH = 'locked_through';
const SETTINGS_TABLE = 'ext_settings';
const EXCEPTIONS_TABLE = 'ext_lock_exceptions';
const LOCK_REASON = 'Books closed';
exports.LOCK_REASON_MAX_LENGTH = 1000;
exports.LOCK_ERRORS = {
    LOCK_EXCEPTION_ACTIVE: 'LOCK_EXCEPTION_ACTIVE',
    LOCK_EXCEPTION_NOT_LOCKED: 'LOCK_EXCEPTION_NOT_LOCKED',
    LOCK_EXCEPTION_RANGE_INVALID: 'LOCK_EXCEPTION_RANGE_INVALID',
    LOCK_EXCEPTION_EXPIRY_PAST: 'LOCK_EXCEPTION_EXPIRY_PAST',
    LOCK_EXCEPTION_ACTOR_REQUIRED: 'LOCK_EXCEPTION_ACTOR_REQUIRED',
    LOCK_EXCEPTION_NOT_FOUND: 'LOCK_EXCEPTION_NOT_FOUND',
};
let ExtLockService = class ExtLockService {
    constructor(tenantKnex, cls, uow, settings, locator, audit) {
        this.tenantKnex = tenantKnex;
        this.cls = cls;
        this.uow = uow;
        this.settings = settings;
        this.locator = locator;
        this.audit = audit;
        this.held = new WeakMap();
    }
    async getLockedThrough(trx) {
        return this.settings.get(LOCKED_THROUGH, trx);
    }
    async setLockedThrough(lockedThrough) {
        const locking = await this.locator.resolve(CommandTransactionsLockingService_1.TransactionsLockingService);
        const day = lockedThrough === null ? null : (0, timestamps_1.toPlainDate)(lockedThrough);
        if (day === null) {
            await locking.cancelTransactionLocking(TransactionsLocking_types_1.TransactionsLockingGroup.All, {
                reason: LOCK_REASON,
            });
        }
        else {
            await locking.commandTransactionsLocking(TransactionsLocking_types_1.TransactionsLockingGroup.All, {
                module: TransactionsLocking_types_1.TransactionsLockingGroup.All,
                lockToDate: day,
                reason: LOCK_REASON,
            });
        }
        const auditId = await this.uow.withTransaction(async (trx) => {
            const before = await this.heldRow(trx, true);
            await trx(SETTINGS_TABLE)
                .where({ key: LOCKED_THROUGH })
                .update({ value: JSON.stringify(day) });
            if (before === day)
                return null;
            return this.audit.record({
                action: 'edit',
                subject: LedgerExt_constants_1.ExtRecordKind.Lock,
                subjectId: null,
                before: { lockedThrough: before },
            }, trx);
        });
        await this.audit.finish(auditId, { lockedThrough: day });
        return day;
    }
    async assertOpen(days, trx) {
        const { lockedThrough, exception } = trx
            ? await this.hold(trx)
            : {
                lockedThrough: await this.getLockedThrough(),
                exception: await this.activeException(),
            };
        if (!lockedThrough)
            return;
        const locked = days.find((day) => day &&
            day <= lockedThrough &&
            !(exception && day >= exception.fromDate && day <= exception.toDate));
        if (locked) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTIONS_DATE_LOCKED, 'The transaction is dated in a period that has been closed.', { lockedThrough, date: locked });
        }
    }
    async createException(input) {
        const actor = this.cls.get(ExtAudit_service_1.ACTOR_CLS_KEY) ?? null;
        if (!actor) {
            throw new ServiceError_1.ServiceError(exports.LOCK_ERRORS.LOCK_EXCEPTION_ACTOR_REQUIRED, 'A lock exception names who made it, in the x-ledger-actor header.');
        }
        const from = (0, timestamps_1.toPlainDate)(input.from);
        const to = (0, timestamps_1.toPlainDate)(input.to);
        const expiresAt = (0, timestamps_1.toInstant)(input.expiresAt);
        const reason = input.reason.trim();
        if (from > to) {
            throw new ServiceError_1.ServiceError(exports.LOCK_ERRORS.LOCK_EXCEPTION_RANGE_INVALID, 'The range of a lock exception ends on or after the day it starts.', { from, to });
        }
        const createdAt = new Date().toISOString();
        if (expiresAt <= createdAt) {
            throw new ServiceError_1.ServiceError(exports.LOCK_ERRORS.LOCK_EXCEPTION_EXPIRY_PAST, 'A lock exception expires at a time still to come.', { expiresAt });
        }
        const { id, auditId } = await this.uow.withTransaction(async (trx) => {
            const lockedThrough = await this.heldRow(trx, true);
            if (!lockedThrough || to > lockedThrough) {
                throw new ServiceError_1.ServiceError(exports.LOCK_ERRORS.LOCK_EXCEPTION_NOT_LOCKED, 'A lock exception opens days that are locked. This range is not locked, or not all of it.', { lockedThrough, from, to });
            }
            const active = await this.activeException(trx);
            if (active) {
                throw new ServiceError_1.ServiceError(exports.LOCK_ERRORS.LOCK_EXCEPTION_ACTIVE, 'One lock exception is active at a time. Revoke it, or wait for it to expire.', { id: active.id, expiresAt: active.expiresAt });
            }
            const [newId] = await trx(EXCEPTIONS_TABLE).insert({
                fromDate: from,
                toDate: to,
                reason,
                actor,
                expiresAt,
                createdAt,
            });
            const audit = await this.audit.record({
                action: 'create',
                subject: LedgerExt_constants_1.ExtRecordKind.LockException,
                subjectId: newId,
                before: null,
            }, trx);
            return { id: newId, auditId: audit };
        });
        const locking = await this.locator.resolve(CommandTransactionsLockingService_1.TransactionsLockingService);
        await locking.unlockTransactionsLockingPartially(TransactionsLocking_types_1.TransactionsLockingGroup.All, { unlockFromDate: from, unlockToDate: to, reason });
        const view = await this.exception(id);
        await this.audit.finish(auditId, view);
        return view;
    }
    async revokeException(id) {
        const before = await this.exception(id);
        if (!before.active)
            return before;
        const revokedAt = new Date().toISOString();
        const auditId = await this.uow.withTransaction(async (trx) => {
            await this.heldRow(trx, true);
            const changed = await trx(EXCEPTIONS_TABLE)
                .where({ id })
                .whereNull('revokedAt')
                .update({
                revokedAt,
                revokedBy: this.cls.get(ExtAudit_service_1.ACTOR_CLS_KEY) ?? null,
            });
            if (!changed)
                return null;
            return this.audit.record({
                action: 'revoke',
                subject: LedgerExt_constants_1.ExtRecordKind.LockException,
                subjectId: id,
                before,
            }, trx);
        });
        await this.closeBigcapitalRange();
        const view = await this.exception(id);
        await this.audit.finish(auditId, view);
        return view;
    }
    async listExceptions() {
        await this.closeBigcapitalRange();
        const rows = await this.tenantKnex()(EXCEPTIONS_TABLE)
            .orderBy('id', 'desc')
            .select('*');
        const now = new Date().toISOString();
        return rows.map((row) => this.view(row, now));
    }
    async closeBigcapitalRange() {
        if (await this.activeException())
            return;
        const repository = await this.locator.resolve(TransactionsLockingRepository_1.TransactionsLockingRepository);
        const meta = await repository.getTransactionsLocking(TransactionsLocking_types_1.TransactionsLockingGroup.All);
        if (!meta.unlockFromDate && !meta.unlockToDate)
            return;
        const locking = await this.locator.resolve(CommandTransactionsLockingService_1.TransactionsLockingService);
        await locking.cancelPartialTransactionsUnlock(TransactionsLocking_types_1.TransactionsLockingGroup.All);
    }
    async exception(id) {
        const row = await this.tenantKnex()(EXCEPTIONS_TABLE)
            .where({ id })
            .first();
        if (!row) {
            throw new ServiceError_1.ServiceError(exports.LOCK_ERRORS.LOCK_EXCEPTION_NOT_FOUND, 'The lock exception was not found.', { id }, common_1.HttpStatus.NOT_FOUND);
        }
        return this.view(row, new Date().toISOString());
    }
    view(row, now) {
        return {
            id: Number(row.id),
            from: row.fromDate,
            to: row.toDate,
            reason: row.reason,
            actor: row.actor,
            expiresAt: row.expiresAt,
            revokedAt: row.revokedAt ?? null,
            revokedBy: row.revokedBy ?? null,
            createdAt: row.createdAt,
            active: !row.revokedAt && row.expiresAt > now,
        };
    }
    async activeException(trx) {
        const row = await (trx ?? this.tenantKnex())(EXCEPTIONS_TABLE)
            .whereNull('revokedAt')
            .where('expiresAt', '>', new Date().toISOString())
            .orderBy('id', 'desc')
            .first();
        return row ?? null;
    }
    async hold(trx) {
        const known = this.held.get(trx);
        if (known)
            return known;
        const held = {
            lockedThrough: await this.heldRow(trx, false),
            exception: await this.activeException(trx),
        };
        this.held.set(trx, held);
        return held;
    }
    async heldRow(trx, forWrite) {
        const read = () => {
            const query = trx(SETTINGS_TABLE).where({ key: LOCKED_THROUGH });
            return (forWrite ? query.forUpdate() : query.forShare()).first();
        };
        let row = await read();
        if (!row) {
            await trx(SETTINGS_TABLE)
                .insert({ key: LOCKED_THROUGH, value: JSON.stringify(null) })
                .onConflict('key')
                .ignore();
            row = await read();
        }
        return row ? JSON.parse(row.value) : null;
    }
};
exports.ExtLockService = ExtLockService;
exports.ExtLockService = ExtLockService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, nestjs_cls_1.ClsService,
        ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExtSettings_service_1.ExtSettingsService,
        ExtServiceLocator_service_1.ExtServiceLocator,
        ExtAudit_service_1.ExtAuditService])
], ExtLockService);
//# sourceMappingURL=ExtLock.service.js.map