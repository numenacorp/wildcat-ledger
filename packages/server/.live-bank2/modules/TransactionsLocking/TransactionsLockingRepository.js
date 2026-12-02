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
exports.parseDate = exports.TransactionsLockingRepository = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const TransactionsLocking_types_1 = require("./types/TransactionsLocking.types");
const common_1 = require("@nestjs/common");
const Settings_types_1 = require("../Settings/Settings.types");
let TransactionsLockingRepository = class TransactionsLockingRepository {
    constructor(settingsStore) {
        this.settingsStore = settingsStore;
    }
    async saveTransactionsLocking(lockingGroup = TransactionsLocking_types_1.TransactionsLockingGroup.All, transactionlocking) {
        const group = `transactions-locking`;
        const settingsStore = await this.settingsStore();
        if (!(0, lodash_1.isUndefined)(transactionlocking.active)) {
            settingsStore.set({
                group,
                key: `${lockingGroup}.active`,
                value: transactionlocking.active,
            });
        }
        if (!(0, lodash_1.isUndefined)(transactionlocking.lockToDate)) {
            settingsStore.set({
                group,
                key: `${lockingGroup}.lock_to_date`,
                value: (0, exports.parseDate)(transactionlocking.lockToDate),
            });
        }
        if (!(0, lodash_1.isUndefined)(transactionlocking.unlockFromDate)) {
            settingsStore.set({
                group,
                key: `${lockingGroup}.unlock_from_date`,
                value: (0, exports.parseDate)(transactionlocking.unlockFromDate),
            });
        }
        if (!(0, lodash_1.isUndefined)(transactionlocking.unlockToDate)) {
            settingsStore.set({
                group,
                key: `${lockingGroup}.unlock_to_date`,
                value: (0, exports.parseDate)(transactionlocking.unlockToDate),
            });
        }
        if (!(0, lodash_1.isUndefined)(transactionlocking.lockReason)) {
            settingsStore.set({
                group,
                key: `${lockingGroup}.lock_reason`,
                value: transactionlocking.lockReason,
            });
        }
        if (!(0, lodash_1.isUndefined)(transactionlocking.unlockReason)) {
            settingsStore.set({
                group,
                key: `${lockingGroup}.unlock_reason`,
                value: transactionlocking.unlockReason,
            });
        }
        if (!(0, lodash_1.isUndefined)(transactionlocking.partialUnlockReason)) {
            settingsStore.set({
                group,
                key: `${lockingGroup}.partial_unlock_reason`,
                value: transactionlocking.partialUnlockReason,
            });
        }
        await settingsStore.save();
    }
    async getTransactionsLocking(lockingGroup = TransactionsLocking_types_1.TransactionsLockingGroup.All) {
        const group = `transactions-locking`;
        const settingsStore = await this.settingsStore();
        const isEnabled = settingsStore.get({
            group,
            key: `${lockingGroup}.active`,
        });
        const _lockFromDate = settingsStore.get({
            group,
            key: `${lockingGroup}.lock_from_date`,
        });
        const lockToDate = settingsStore.get({
            group,
            key: `${lockingGroup}.lock_to_date`,
        });
        const unlockFromDate = settingsStore.get({
            group,
            key: `${lockingGroup}.unlock_from_date`,
        });
        const unlockToDate = settingsStore.get({
            group,
            key: `${lockingGroup}.unlock_to_date`,
        });
        const lockReason = settingsStore.get({
            group,
            key: `${lockingGroup}.lock_reason`,
        });
        const unlockReason = settingsStore.get({
            group,
            key: `${lockingGroup}.unlock_reason`,
        });
        const partialUnlockReason = settingsStore.get({
            group,
            key: `${lockingGroup}.partial_unlock_reason`,
        });
        return {
            isEnabled,
            lockToDate: lockToDate || null,
            unlockFromDate: unlockFromDate || null,
            unlockToDate: unlockToDate || null,
            isPartialUnlock: Boolean(unlockToDate && unlockFromDate),
            lockReason: lockReason || '',
            unlockReason: unlockReason || '',
            partialUnlockReason: partialUnlockReason || '',
        };
    }
    async getTransactionsLockingType() {
        const settingsStore = await this.settingsStore();
        const lockingType = settingsStore.get({
            group: 'transactions-locking',
            key: 'locking-type',
        });
        return lockingType || 'partial';
    }
    async flagTransactionsLockingType(transactionsType) {
        const settingsStore = await this.settingsStore();
        settingsStore.set({
            group: 'transactions-locking',
            key: 'locking-type',
            value: transactionsType,
        });
        await settingsStore.save();
    }
};
exports.TransactionsLockingRepository = TransactionsLockingRepository;
exports.TransactionsLockingRepository = TransactionsLockingRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [Function])
], TransactionsLockingRepository);
const parseDate = (date) => {
    return date ? moment(date).utcOffset(0).format('YYYY-MM-DD') : '';
};
exports.parseDate = parseDate;
//# sourceMappingURL=TransactionsLockingRepository.js.map