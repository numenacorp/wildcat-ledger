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
exports.QueryTransactionsLocking = void 0;
const common_1 = require("@nestjs/common");
const TransactionsLocking_types_1 = require("../types/TransactionsLocking.types");
const constants_1 = require("../constants");
const TransactionsLockingRepository_1 = require("../TransactionsLockingRepository");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const TransactionsLockingMetaTransformer_1 = require("./TransactionsLockingMetaTransformer");
let QueryTransactionsLocking = class QueryTransactionsLocking {
    constructor(transactionsLockingRepo, transformer) {
        this.transactionsLockingRepo = transactionsLockingRepo;
        this.transformer = transformer;
        this.getTransactionsLockingModules = async () => {
            const modules = constants_1.TRANSACTIONS_LOCKING_SCHEMA.map((schema) => this.getTransactionsLockingModuleMeta(schema.module));
            return Promise.all(modules);
        };
        this.getTransactionsLockingAll = () => {
            return this.getTransactionsLockingModuleMeta(TransactionsLocking_types_1.TransactionsLockingGroup.All);
        };
        this.getTransactionsLockingModuleMeta = async (module) => {
            const meta = await this.transactionsLockingRepo.getTransactionsLocking(module);
            return this.transformer.transform(meta, new TransactionsLockingMetaTransformer_1.TransactionsLockingMetaTransformer(), { module });
        };
        this.getTransactionsLockingList = async () => {
            const lockingType = await this.transactionsLockingRepo.getTransactionsLockingType();
            const all = await this.getTransactionsLockingAll();
            const modules = await this.getTransactionsLockingModules();
            return {
                lockingType,
                all,
                modules,
            };
        };
    }
};
exports.QueryTransactionsLocking = QueryTransactionsLocking;
exports.QueryTransactionsLocking = QueryTransactionsLocking = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsLockingRepository_1.TransactionsLockingRepository,
        TransformerInjectable_service_1.TransformerInjectable])
], QueryTransactionsLocking);
//# sourceMappingURL=QueryTransactionsLocking.js.map