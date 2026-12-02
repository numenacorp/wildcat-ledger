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
exports.ExtMarkedAccountsService = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const ExtSettings_service_1 = require("../common/ExtSettings.service");
const markedAccounts_1 = require("./markedAccounts");
let ExtMarkedAccountsService = class ExtMarkedAccountsService {
    constructor(settings) {
        this.settings = settings;
    }
    async mark(slug, accountId, trx) {
        await this.settings.set((0, markedAccounts_1.markedAccountSetting)(slug), accountId, trx);
    }
    async find(slug, trx) {
        const id = await this.settings.get((0, markedAccounts_1.markedAccountSetting)(slug), trx);
        return id === null || id === undefined ? null : Number(id);
    }
    async get(slug, trx) {
        const id = await this.find(slug, trx);
        if (id === null) {
            throw new ServiceError_1.ServiceError(markedAccounts_1.MARKED_ACCOUNT_ERRORS.ACCOUNT_NOT_MARKED, `The chart marks no account as "${slug}", which this write posts to.`, { slug });
        }
        return id;
    }
    async ids(trx) {
        const ids = await Promise.all(Object.keys(markedAccounts_1.MARKED_ACCOUNTS).map((slug) => this.find(slug, trx)));
        return new Set(ids.filter((id) => id !== null));
    }
};
exports.ExtMarkedAccountsService = ExtMarkedAccountsService;
exports.ExtMarkedAccountsService = ExtMarkedAccountsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ExtSettings_service_1.ExtSettingsService])
], ExtMarkedAccountsService);
//# sourceMappingURL=ExtMarkedAccounts.service.js.map