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
exports.SaleInvoicesExportable = void 0;
const Exportable_1 = require("../../Export/Exportable");
const common_1 = require("@nestjs/common");
const SaleInvoices_application_1 = require("../SaleInvoices.application");
const constants_1 = require("../../Export/constants");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const SaleInvoice_1 = require("../models/SaleInvoice");
let SaleInvoicesExportable = class SaleInvoicesExportable extends Exportable_1.Exportable {
    constructor(saleInvoicesApplication) {
        super();
        this.saleInvoicesApplication = saleInvoicesApplication;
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
        return this.saleInvoicesApplication
            .getSaleInvoices(parsedQuery)
            .then((output) => output.data);
    }
};
exports.SaleInvoicesExportable = SaleInvoicesExportable;
exports.SaleInvoicesExportable = SaleInvoicesExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: SaleInvoice_1.SaleInvoice.name }),
    __metadata("design:paramtypes", [SaleInvoices_application_1.SaleInvoiceApplication])
], SaleInvoicesExportable);
//# sourceMappingURL=SaleInvoicesExportable.js.map