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
exports.JournalSheetApplication = void 0;
const common_1 = require("@nestjs/common");
const JournalSheetService_1 = require("./JournalSheetService");
const JournalSheetTableInjectable_1 = require("./JournalSheetTableInjectable");
const JournalSheetExport_1 = require("./JournalSheetExport");
const JournalSheetPdfInjectable_1 = require("./JournalSheetPdfInjectable");
let JournalSheetApplication = class JournalSheetApplication {
    constructor(journalSheetTable, journalSheet, journalExport, journalPdf) {
        this.journalSheetTable = journalSheetTable;
        this.journalSheet = journalSheet;
        this.journalExport = journalExport;
        this.journalPdf = journalPdf;
    }
    sheet(query) {
        return this.journalSheet.journalSheet(query);
    }
    table(query) {
        return this.journalSheetTable.table(query);
    }
    xlsx(query) {
        return this.journalExport.xlsx(query);
    }
    csv(query) {
        return this.journalExport.csv(query);
    }
    pdf(query) {
        return this.journalPdf.pdf(query);
    }
};
exports.JournalSheetApplication = JournalSheetApplication;
exports.JournalSheetApplication = JournalSheetApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [JournalSheetTableInjectable_1.JournalSheetTableInjectable,
        JournalSheetService_1.JournalSheetService,
        JournalSheetExport_1.JournalSheetExportInjectable,
        JournalSheetPdfInjectable_1.JournalSheetPdfInjectable])
], JournalSheetApplication);
//# sourceMappingURL=JournalSheetApplication.js.map