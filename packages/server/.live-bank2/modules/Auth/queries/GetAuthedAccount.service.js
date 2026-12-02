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
exports.GetAuthenticatedAccount = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetAuthedAccount_transformer_1 = require("./GetAuthedAccount.transformer");
let GetAuthenticatedAccount = class GetAuthenticatedAccount {
    constructor(tenancyContext, transformer) {
        this.tenancyContext = tenancyContext;
        this.transformer = transformer;
    }
    async getAccount() {
        const account = await this.tenancyContext.getSystemUser();
        return this.transformer.transform(account, new GetAuthedAccount_transformer_1.GetAuthedAccountTransformer());
    }
};
exports.GetAuthenticatedAccount = GetAuthenticatedAccount;
exports.GetAuthenticatedAccount = GetAuthenticatedAccount = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        TransformerInjectable_service_1.TransformerInjectable])
], GetAuthenticatedAccount);
//# sourceMappingURL=GetAuthedAccount.service.js.map