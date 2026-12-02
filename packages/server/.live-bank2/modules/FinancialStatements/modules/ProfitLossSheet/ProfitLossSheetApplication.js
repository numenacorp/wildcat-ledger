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
exports.ProfitLossSheetApplication = void 0;
const common_1 = require("@nestjs/common");
const ProfitLossSheetExportInjectable_1 = require("./ProfitLossSheetExportInjectable");
const ProfitLossSheetTableInjectable_1 = require("./ProfitLossSheetTableInjectable");
const ProfitLossTablePdfInjectable_1 = require("./ProfitLossTablePdfInjectable");
const ProfitLossSheetService_1 = require("./ProfitLossSheetService");
let ProfitLossSheetApplication = class ProfitLossSheetApplication {
    constructor(profitLossTable, profitLossExport, profitLossSheet, profitLossPdf) {
        this.profitLossTable = profitLossTable;
        this.profitLossExport = profitLossExport;
        this.profitLossSheet = profitLossSheet;
        this.profitLossPdf = profitLossPdf;
    }
    sheet(query) {
        return this.profitLossSheet.profitLossSheet(query);
    }
    table(query) {
        return this.profitLossTable.table(query);
    }
    csv(query) {
        return this.profitLossExport.csv(query);
    }
    xlsx(query) {
        return this.profitLossExport.xlsx(query);
    }
    pdf(query) {
        return this.profitLossPdf.pdf(query);
    }
};
exports.ProfitLossSheetApplication = ProfitLossSheetApplication;
exports.ProfitLossSheetApplication = ProfitLossSheetApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ProfitLossSheetTableInjectable_1.ProfitLossSheetTableInjectable,
        ProfitLossSheetExportInjectable_1.ProfitLossSheetExportInjectable,
        ProfitLossSheetService_1.ProfitLossSheetService,
        ProfitLossTablePdfInjectable_1.ProfitLossTablePdfInjectable])
], ProfitLossSheetApplication);
//# sourceMappingURL=ProfitLossSheetApplication.js.map