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
exports.AutoIncrementManualJournal = void 0;
const common_1 = require("@nestjs/common");
const AutoIncrementOrders_service_1 = require("../../AutoIncrementOrders/AutoIncrementOrders.service");
let AutoIncrementManualJournal = class AutoIncrementManualJournal {
    constructor(autoIncrementOrdersService) {
        this.autoIncrementOrdersService = autoIncrementOrdersService;
        this.autoIncrementEnabled = () => {
            return this.autoIncrementOrdersService.autoIncrementEnabled('manual_journals');
        };
        this.getNextJournalNumber = () => {
            return this.autoIncrementOrdersService.getNextTransactionNumber('manual_journals');
        };
        this.incrementNextJournalNumber = () => {
            return this.autoIncrementOrdersService.incrementSettingsNextNumber('manual_journals');
        };
    }
};
exports.AutoIncrementManualJournal = AutoIncrementManualJournal;
exports.AutoIncrementManualJournal = AutoIncrementManualJournal = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [AutoIncrementOrders_service_1.AutoIncrementOrdersService])
], AutoIncrementManualJournal);
//# sourceMappingURL=AutoIncrementManualJournal.service.js.map