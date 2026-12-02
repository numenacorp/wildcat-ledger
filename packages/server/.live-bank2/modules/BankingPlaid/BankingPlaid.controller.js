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
exports.BankingPlaidController = void 0;
const common_1 = require("@nestjs/common");
const PlaidApplication_1 = require("./PlaidApplication");
const PlaidItem_dto_1 = require("./dtos/PlaidItem.dto");
const swagger_1 = require("@nestjs/swagger");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let BankingPlaidController = class BankingPlaidController {
    constructor(plaidApplication) {
        this.plaidApplication = plaidApplication;
    }
    getLinkToken() {
        return this.plaidApplication.getLinkToken();
    }
    exchangeToken(itemDTO) {
        return this.plaidApplication.exchangeToken(itemDTO);
    }
};
exports.BankingPlaidController = BankingPlaidController;
__decorate([
    (0, common_1.Post)('link-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Get Plaid link token' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BankingPlaidController.prototype, "getLinkToken", null);
__decorate([
    (0, common_1.Post)('exchange-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Exchange Plaid access token' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PlaidItem_dto_1.PlaidItemDto]),
    __metadata("design:returntype", void 0)
], BankingPlaidController.prototype, "exchangeToken", null);
exports.BankingPlaidController = BankingPlaidController = __decorate([
    (0, common_1.Controller)('banking/plaid'),
    (0, swagger_1.ApiTags)('Banking Plaid'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.BankFeeds),
    __metadata("design:paramtypes", [PlaidApplication_1.PlaidApplication])
], BankingPlaidController);
//# sourceMappingURL=BankingPlaid.controller.js.map