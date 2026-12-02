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
exports.SaleReceiptsExportable = void 0;
const Exportable_1 = require("../../Export/Exportable");
const common_1 = require("@nestjs/common");
const SaleReceiptApplication_service_1 = require("../SaleReceiptApplication.service");
const constants_1 = require("../../Export/constants");
let SaleReceiptsExportable = class SaleReceiptsExportable extends Exportable_1.Exportable {
    constructor(saleReceiptsApp) {
        super();
        this.saleReceiptsApp = saleReceiptsApp;
    }
    exportable(query) {
        const filterQuery = (query) => {
            query.withGraphFetched('branch');
            query.withGraphFetched('warehouse');
        };
        const parsedQuery = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            ...query,
            page: 1,
            pageSize: constants_1.EXPORT_SIZE_LIMIT,
            filterQuery,
        };
        return this.saleReceiptsApp
            .getSaleReceipts(parsedQuery)
            .then((output) => output.data);
    }
};
exports.SaleReceiptsExportable = SaleReceiptsExportable;
exports.SaleReceiptsExportable = SaleReceiptsExportable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SaleReceiptApplication_service_1.SaleReceiptApplication])
], SaleReceiptsExportable);
//# sourceMappingURL=SaleReceiptsExportable.js.map