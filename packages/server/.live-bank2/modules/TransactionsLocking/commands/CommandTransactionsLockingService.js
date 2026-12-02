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
exports.TransactionsLockingService = void 0;
const lodash_1 = require("lodash");
const TransactionsLocking_types_1 = require("../types/TransactionsLocking.types");
const TransactionsLockingRepository_1 = require("../TransactionsLockingRepository");
const constants_1 = require("../constants");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const Modules = ['all', 'sales', 'purchases', 'financial'];
let TransactionsLockingService = class TransactionsLockingService {
    constructor(transactionsLockingRepo, eventPublisher) {
        this.transactionsLockingRepo = transactionsLockingRepo;
        this.eventPublisher = eventPublisher;
        this.commandTransactionsLocking = async (module = TransactionsLocking_types_1.TransactionsLockingGroup.All, transactionLockingDTO) => {
            this.validateTransactionsLockingModule(module);
            await this.transactionsLockingRepo.saveTransactionsLocking(module, {
                active: true,
                lockToDate: transactionLockingDTO.lockToDate,
                lockReason: transactionLockingDTO.reason,
            });
            await this.transactionsLockingRepo.flagTransactionsLockingType(module === TransactionsLocking_types_1.TransactionsLockingGroup.All
                ? TransactionsLocking_types_1.TransactionsLockingType.All
                : TransactionsLocking_types_1.TransactionsLockingType.Partial);
            await this.eventPublisher.emitAsync(events_1.events.transactionsLocking.partialUnlocked, {
                module,
                transactionLockingDTO,
            });
            return this.transactionsLockingRepo.getTransactionsLocking(module);
        };
        this.cancelTransactionLocking = async (module = TransactionsLocking_types_1.TransactionsLockingGroup.All, cancelLockingDTO) => {
            this.validateTransactionsLockingModule(module);
            await this.transactionsLockingRepo.saveTransactionsLocking(module, {
                active: false,
                unlockFromDate: '',
                unlockToDate: '',
                unlockReason: cancelLockingDTO.reason,
            });
            await this.transactionsLockingRepo.flagTransactionsLockingType(TransactionsLocking_types_1.TransactionsLockingType.Partial);
            await this.eventPublisher.emitAsync(events_1.events.transactionsLocking.partialUnlocked, {
                module,
                cancelLockingDTO,
            });
            return this.transactionsLockingRepo.getTransactionsLocking(module);
        };
        this.unlockTransactionsLockingPartially = async (moduleGroup = TransactionsLocking_types_1.TransactionsLockingGroup.All, partialTransactionLockingDTO) => {
            this.validateTransactionsLockingModule(moduleGroup);
            const lockingType = await this.transactionsLockingRepo.getTransactionsLockingType();
            if (moduleGroup !== TransactionsLocking_types_1.TransactionsLockingGroup.All) {
                this.validateLockingTypeNotAll(lockingType);
            }
            await this.transactionsLockingRepo.saveTransactionsLocking(moduleGroup, {
                ...(0, lodash_1.omit)(partialTransactionLockingDTO, ['reason']),
                partialUnlockReason: partialTransactionLockingDTO.reason,
            });
            return this.transactionsLockingRepo.getTransactionsLocking(moduleGroup);
        };
        this.cancelPartialTransactionsUnlock = async (module = TransactionsLocking_types_1.TransactionsLockingGroup.All) => {
            this.validateTransactionsLockingModule(module);
            await this.transactionsLockingRepo.saveTransactionsLocking(module, {
                unlockFromDate: '',
                unlockToDate: '',
                partialUnlockReason: '',
            });
        };
        this.validateLockingTypeNotPartial = (lockingType) => {
            if (lockingType === TransactionsLocking_types_1.TransactionsLockingType.Partial) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTION_LOCKING_PARTIAL);
            }
        };
        this.validateLockingTypeNotAll = (lockingType) => {
            if (lockingType === TransactionsLocking_types_1.TransactionsLockingType.All) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTION_LOCKING_ALL);
            }
        };
        this.validateTransactionsLockingModule = (module) => {
            if (Modules.indexOf(module) === -1) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTIONS_LOCKING_MODULE_NOT_FOUND);
            }
        };
    }
};
exports.TransactionsLockingService = TransactionsLockingService;
exports.TransactionsLockingService = TransactionsLockingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsLockingRepository_1.TransactionsLockingRepository,
        event_emitter_1.EventEmitter2])
], TransactionsLockingService);
//# sourceMappingURL=CommandTransactionsLockingService.js.map