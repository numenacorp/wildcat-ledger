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
exports.ActivateAccount = void 0;
const common_1 = require("@nestjs/common");
const Account_model_1 = require("./models/Account.model");
const Account_repository_1 = require("./repositories/Account.repository");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../common/events/events");
let ActivateAccount = class ActivateAccount {
    constructor(eventEmitter, uow, accountRepository, accountModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.accountRepository = accountRepository;
        this.accountModel = accountModel;
        this.activateAccount = async (accountId, activate) => {
            const oldAccount = await this.accountModel()
                .query()
                .findById(accountId)
                .throwIfNotFound();
            const accountsGraph = await this.accountRepository.getDependencyGraph();
            const dependenciesAccounts = accountsGraph.dependenciesOf(accountId);
            const patchAccountsIds = [...dependenciesAccounts, accountId];
            return this.uow.withTransaction(async (trx) => {
                if (activate) {
                    await this.accountRepository.activateByIds(patchAccountsIds, trx);
                }
                else {
                    await this.accountRepository.inactivateByIds(patchAccountsIds, trx);
                }
                this.eventEmitter.emitAsync(events_1.events.accounts.onActivated, {
                    accountId,
                    activate,
                    account: oldAccount,
                    trx,
                });
            });
        };
    }
};
exports.ActivateAccount = ActivateAccount;
exports.ActivateAccount = ActivateAccount = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        Account_repository_1.AccountRepository, Function])
], ActivateAccount);
//# sourceMappingURL=ActivateAccount.service.js.map