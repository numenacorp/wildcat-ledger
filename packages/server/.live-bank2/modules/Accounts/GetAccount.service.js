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
exports.GetAccount = void 0;
const common_1 = require("@nestjs/common");
const Account_transformer_1 = require("./Account.transformer");
const Account_model_1 = require("./models/Account.model");
const Account_repository_1 = require("./repositories/Account.repository");
const TransformerInjectable_service_1 = require("../Transformer/TransformerInjectable.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../common/events/events");
let GetAccount = class GetAccount {
    constructor(accountModel, accountRepository, transformer, eventEmitter) {
        this.accountModel = accountModel;
        this.accountRepository = accountRepository;
        this.transformer = transformer;
        this.eventEmitter = eventEmitter;
    }
    async getAccount(accountId) {
        const account = await this.accountModel()
            .query()
            .findById(accountId)
            .withGraphFetched('plaidItem')
            .throwIfNotFound();
        const accountsGraph = await this.accountRepository.getDependencyGraph();
        const transformed = await this.transformer.transform(account, new Account_transformer_1.AccountTransformer(), { accountsGraph });
        const eventPayload = { accountId };
        await this.eventEmitter.emitAsync(events_1.events.accounts.onViewed, eventPayload);
        return transformed;
    }
};
exports.GetAccount = GetAccount;
exports.GetAccount = GetAccount = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function, Account_repository_1.AccountRepository,
        TransformerInjectable_service_1.TransformerInjectable,
        event_emitter_1.EventEmitter2])
], GetAccount);
//# sourceMappingURL=GetAccount.service.js.map