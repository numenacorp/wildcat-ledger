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
exports.TransactionsByVendorTableInjectable = void 0;
const TransactionsByVendorTable_1 = require("./TransactionsByVendorTable");
const TransactionsByVendorInjectable_1 = require("./TransactionsByVendorInjectable");
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
let TransactionsByVendorTableInjectable = class TransactionsByVendorTableInjectable {
    constructor(transactionsByVendor, i18n) {
        this.transactionsByVendor = transactionsByVendor;
        this.i18n = i18n;
    }
    async table(query) {
        const sheet = await this.transactionsByVendor.transactionsByVendors(query);
        const table = new TransactionsByVendorTable_1.TransactionsByVendorsTable(sheet.data, this.i18n, sheet.meta.dateFormat);
        return {
            table: {
                rows: table.tableRows(),
                columns: table.tableColumns(),
            },
            query,
            meta: sheet.meta,
        };
    }
};
exports.TransactionsByVendorTableInjectable = TransactionsByVendorTableInjectable;
exports.TransactionsByVendorTableInjectable = TransactionsByVendorTableInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TransactionsByVendorInjectable_1.TransactionsByVendorsInjectable,
        nestjs_i18n_1.I18nService])
], TransactionsByVendorTableInjectable);
//# sourceMappingURL=TransactionsByVendorTableInjectable.js.map