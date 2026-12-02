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
exports.VendorCreditsExportable = void 0;
const common_1 = require("@nestjs/common");
const VendorCreditsApplication_service_1 = require("../VendorCreditsApplication.service");
const Exportable_1 = require("../../Export/Exportable");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const VendorCredit_1 = require("../models/VendorCredit");
let VendorCreditsExportable = class VendorCreditsExportable extends Exportable_1.Exportable {
    constructor(vendorCreditsApp) {
        super();
        this.vendorCreditsApp = vendorCreditsApp;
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
            pageSize: 12000,
            filterQuery,
        };
        return this.vendorCreditsApp
            .getVendorCredits(parsedQuery)
            .then((output) => output.data);
    }
};
exports.VendorCreditsExportable = VendorCreditsExportable;
exports.VendorCreditsExportable = VendorCreditsExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: VendorCredit_1.VendorCredit.name }),
    __metadata("design:paramtypes", [VendorCreditsApplication_service_1.VendorCreditsApplicationService])
], VendorCreditsExportable);
//# sourceMappingURL=VendorCreditsExportable.js.map