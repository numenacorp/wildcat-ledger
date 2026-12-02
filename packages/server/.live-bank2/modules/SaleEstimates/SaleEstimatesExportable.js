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
exports.SaleEstimatesExportable = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../Export/constants");
const Exportable_1 = require("../Export/Exportable");
const SaleEstimates_application_1 = require("./SaleEstimates.application");
const ExportableModel_decorator_1 = require("../Export/decorators/ExportableModel.decorator");
const SaleEstimate_1 = require("./models/SaleEstimate");
let SaleEstimatesExportable = class SaleEstimatesExportable extends Exportable_1.Exportable {
    constructor(saleEstimatesApplication) {
        super();
        this.saleEstimatesApplication = saleEstimatesApplication;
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
        return this.saleEstimatesApplication
            .getSaleEstimates(parsedQuery)
            .then((output) => output.data);
    }
};
exports.SaleEstimatesExportable = SaleEstimatesExportable;
exports.SaleEstimatesExportable = SaleEstimatesExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: SaleEstimate_1.SaleEstimate.name }),
    __metadata("design:paramtypes", [SaleEstimates_application_1.SaleEstimatesApplication])
], SaleEstimatesExportable);
//# sourceMappingURL=SaleEstimatesExportable.js.map