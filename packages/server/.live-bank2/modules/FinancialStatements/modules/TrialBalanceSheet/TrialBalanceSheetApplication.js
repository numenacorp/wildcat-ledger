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
exports.TrialBalanceSheetApplication = void 0;
const common_1 = require("@nestjs/common");
const TrialBalanceSheetTableInjectable_1 = require("./TrialBalanceSheetTableInjectable");
const TrialBalanceExportInjectable_1 = require("./TrialBalanceExportInjectable");
const TrialBalanceSheetInjectable_1 = require("./TrialBalanceSheetInjectable");
let TrialBalanceSheetApplication = class TrialBalanceSheetApplication {
    constructor(sheetService, tablable, exportable) {
        this.sheetService = sheetService;
        this.tablable = tablable;
        this.exportable = exportable;
    }
    sheet(query) {
        return this.sheetService.trialBalanceSheet(query);
    }
    table(query) {
        return this.tablable.table(query);
    }
    csv(query) {
        return this.exportable.csv(query);
    }
    async xlsx(query) {
        return this.exportable.xlsx(query);
    }
    async pdf(query) {
        return this.exportable.pdf(query);
    }
};
exports.TrialBalanceSheetApplication = TrialBalanceSheetApplication;
exports.TrialBalanceSheetApplication = TrialBalanceSheetApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TrialBalanceSheetInjectable_1.TrialBalanceSheetService,
        TrialBalanceSheetTableInjectable_1.TrialBalanceSheetTableInjectable,
        TrialBalanceExportInjectable_1.TrialBalanceExportInjectable])
], TrialBalanceSheetApplication);
//# sourceMappingURL=TrialBalanceSheetApplication.js.map