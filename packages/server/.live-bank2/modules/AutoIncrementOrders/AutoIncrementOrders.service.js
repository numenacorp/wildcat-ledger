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
exports.AutoIncrementOrdersService = void 0;
const common_1 = require("@nestjs/common");
const Settings_types_1 = require("../Settings/Settings.types");
const transaction_increment_1 = require("../../utils/transaction-increment");
let AutoIncrementOrdersService = class AutoIncrementOrdersService {
    constructor(settingsStore) {
        this.settingsStore = settingsStore;
        this.autoIncrementEnabled = async (settingsGroup) => {
            const settingsStore = await this.settingsStore();
            const group = settingsGroup;
            return settingsStore.get({ group, key: 'auto_increment' }, false);
        };
    }
    async getNextTransactionNumber(group) {
        const settingsStore = await this.settingsStore();
        const autoIncrement = await this.autoIncrementEnabled(group);
        const settingNo = settingsStore.get({ group, key: 'next_number' }, '');
        const settingPrefix = settingsStore.get({ group, key: 'number_prefix' }, '');
        return autoIncrement ? `${settingPrefix}${settingNo}` : '';
    }
    async incrementSettingsNextNumber(group) {
        const settingsStore = await this.settingsStore();
        const settingNo = settingsStore.get({ group, key: 'next_number' });
        const autoIncrement = settingsStore.get({ group, key: 'auto_increment' });
        if (!autoIncrement) {
            return;
        }
        settingsStore.set({ group, key: 'next_number' }, (0, transaction_increment_1.transactionIncrement)(settingNo));
        await settingsStore.save();
    }
};
exports.AutoIncrementOrdersService = AutoIncrementOrdersService;
exports.AutoIncrementOrdersService = AutoIncrementOrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [Function])
], AutoIncrementOrdersService);
//# sourceMappingURL=AutoIncrementOrders.service.js.map