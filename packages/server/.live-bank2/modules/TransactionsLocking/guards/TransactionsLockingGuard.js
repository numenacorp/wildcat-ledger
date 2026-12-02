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
exports.TransactionsLockingGuard = void 0;
const moment = require("moment");
const common_1 = require("@nestjs/common");
const TransactionsLocking_types_1 = require("../types/TransactionsLocking.types");
const TransactionsLockingRepository_1 = require("../TransactionsLockingRepository");
const constants_1 = require("../constants");
const ServiceError_1 = require("../../Items/ServiceError");
let TransactionsLockingGuard = class TransactionsLockingGuard {
    constructor(transactionsLockingRepo) {
        this.transactionsLockingRepo = transactionsLockingRepo;
        this.isTransactionsLocking = async (transactionDate, lockingGroup = TransactionsLocking_types_1.TransactionsLockingGroup.All) => {
            const { isEnabled, unlockFromDate, unlockToDate, lockToDate } = await this.transactionsLockingRepo.getTransactionsLocking(lockingGroup);
            if (!isEnabled)
                return false;
            const inLockingDate = moment(transactionDate).isSameOrBefore(lockToDate);
            const inUnlockDate = unlockFromDate && unlockToDate
                ? moment(transactionDate).isSameOrAfter(unlockFromDate) &&
                    moment(transactionDate).isSameOrBefore(unlockToDate)
                : false;
            return !!(isEnabled && inLockingDate && !inUnlockDate);
        };
        this.validateTransactionsLocking = async (transactionDate, lockingGroup) => {
            const isLocked = await this.isTransactionsLocking(transactionDate, lockingGroup);
            if (isLocked) {
                await this.throwTransactionsLockError(lockingGroup);
            }
        };
        this.throwTransactionsLockError = async (lockingGroup) => {
            const { lockToDate } = await this.transactionsLockingRepo.getTransactionsLocking(lockingGroup);
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTIONS_DATE_LOCKED, 'Transactions locked', {
                lockedToDate: lockToDate,
                formattedLockedToDate: moment(lockToDate).format('YYYY/MM/DD'),
            });
        };
        this.transactionsLockingGuard = async (transactionDate, moduleType) => {
            const lockingType = await this.transactionsLockingRepo.getTransactionsLockingType();
            if (lockingType === TransactionsLocking_types_1.TransactionsLockingGroup.All) {
                await this.validateTransactionsLocking(transactionDate, TransactionsLocking_types_1.TransactionsLockingGroup.All);
                return;
            }
            await this.validateTransactionsLocking(transactionDate, moduleType);
        };
    }
};
exports.TransactionsLockingGuard = TransactionsLockingGuard;
exports.TransactionsLockingGuard = TransactionsLockingGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsLockingRepository_1.TransactionsLockingRepository])
], TransactionsLockingGuard);
//# sourceMappingURL=TransactionsLockingGuard.js.map