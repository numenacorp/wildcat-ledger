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
exports.TransactionsByVendorApplication = void 0;
const common_1 = require("@nestjs/common");
const TransactionsByVendorExportInjectable_1 = require("./TransactionsByVendorExportInjectable");
const TransactionsByVendorTableInjectable_1 = require("./TransactionsByVendorTableInjectable");
const TransactionsByVendorInjectable_1 = require("./TransactionsByVendorInjectable");
const TransactionsByVendorPdf_1 = require("./TransactionsByVendorPdf");
let TransactionsByVendorApplication = class TransactionsByVendorApplication {
    constructor(transactionsByVendorTable, transactionsByVendorExport, transactionsByVendorSheet, transactionsByVendorPdf) {
        this.transactionsByVendorTable = transactionsByVendorTable;
        this.transactionsByVendorExport = transactionsByVendorExport;
        this.transactionsByVendorSheet = transactionsByVendorSheet;
        this.transactionsByVendorPdf = transactionsByVendorPdf;
    }
    sheet(query) {
        return this.transactionsByVendorSheet.transactionsByVendors(query);
    }
    table(query) {
        return this.transactionsByVendorTable.table(query);
    }
    csv(query) {
        return this.transactionsByVendorExport.csv(query);
    }
    xlsx(query) {
        return this.transactionsByVendorExport.xlsx(query);
    }
    pdf(query) {
        return this.transactionsByVendorPdf.pdf(query);
    }
};
exports.TransactionsByVendorApplication = TransactionsByVendorApplication;
exports.TransactionsByVendorApplication = TransactionsByVendorApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsByVendorTableInjectable_1.TransactionsByVendorTableInjectable,
        TransactionsByVendorExportInjectable_1.TransactionsByVendorExportInjectable,
        TransactionsByVendorInjectable_1.TransactionsByVendorsInjectable,
        TransactionsByVendorPdf_1.TransactionsByVendorsPdf])
], TransactionsByVendorApplication);
//# sourceMappingURL=TransactionsByVendorApplication.js.map