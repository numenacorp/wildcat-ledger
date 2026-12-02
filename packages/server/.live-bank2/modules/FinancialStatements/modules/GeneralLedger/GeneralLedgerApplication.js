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
exports.GeneralLedgerApplication = void 0;
const GeneralLedgerTableInjectable_1 = require("./GeneralLedgerTableInjectable");
const GeneralLedgerExport_1 = require("./GeneralLedgerExport");
const GeneralLedgerService_1 = require("./GeneralLedgerService");
const GeneralLedgerPdf_1 = require("./GeneralLedgerPdf");
const common_1 = require("@nestjs/common");
let GeneralLedgerApplication = class GeneralLedgerApplication {
    constructor(GLTable, GLExport, GLSheet, GLPdf) {
        this.GLTable = GLTable;
        this.GLExport = GLExport;
        this.GLSheet = GLSheet;
        this.GLPdf = GLPdf;
    }
    sheet(query) {
        return this.GLSheet.generalLedger(query);
    }
    table(query) {
        return this.GLTable.table(query);
    }
    xlsx(query) {
        return this.GLExport.xlsx(query);
    }
    csv(query) {
        return this.GLExport.csv(query);
    }
    pdf(query) {
        return this.GLPdf.pdf(query);
    }
};
exports.GeneralLedgerApplication = GeneralLedgerApplication;
exports.GeneralLedgerApplication = GeneralLedgerApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GeneralLedgerTableInjectable_1.GeneralLedgerTableInjectable,
        GeneralLedgerExport_1.GeneralLedgerExportInjectable,
        GeneralLedgerService_1.GeneralLedgerService,
        GeneralLedgerPdf_1.GeneralLedgerPdf])
], GeneralLedgerApplication);
//# sourceMappingURL=GeneralLedgerApplication.js.map