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
exports.BalanceSheetApplication = void 0;
const common_1 = require("@nestjs/common");
const BalanceSheetExportInjectable_1 = require("./BalanceSheetExportInjectable");
const BalanceSheetTableInjectable_1 = require("./BalanceSheetTableInjectable");
const BalanceSheetInjectable_1 = require("./BalanceSheetInjectable");
let BalanceSheetApplication = class BalanceSheetApplication {
    constructor(balanceSheetExportService, balanceSheetTableService, balanceSheetService) {
        this.balanceSheetExportService = balanceSheetExportService;
        this.balanceSheetTableService = balanceSheetTableService;
        this.balanceSheetService = balanceSheetService;
    }
    sheet(query) {
        return this.balanceSheetService.balanceSheet(query);
    }
    table(query) {
        return this.balanceSheetTableService.table(query);
    }
    xlsx(query) {
        return this.balanceSheetExportService.xlsx(query);
    }
    csv(query) {
        return this.balanceSheetExportService.csv(query);
    }
    pdf(query) {
        return this.balanceSheetExportService.pdf(query);
    }
};
exports.BalanceSheetApplication = BalanceSheetApplication;
exports.BalanceSheetApplication = BalanceSheetApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BalanceSheetExportInjectable_1.BalanceSheetExportInjectable,
        BalanceSheetTableInjectable_1.BalanceSheetTableInjectable,
        BalanceSheetInjectable_1.BalanceSheetInjectable])
], BalanceSheetApplication);
//# sourceMappingURL=BalanceSheetApplication.js.map