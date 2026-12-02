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
exports.BillPaymentsExportable = void 0;
const common_1 = require("@nestjs/common");
const BillPaymentsApplication_service_1 = require("../BillPaymentsApplication.service");
const Exportable_1 = require("../../Export/Exportable");
const constants_1 = require("../../Export/constants");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const BillPayment_1 = require("../models/BillPayment");
let BillPaymentsExportable = class BillPaymentsExportable extends Exportable_1.Exportable {
    constructor(billPaymentsApplication) {
        super();
        this.billPaymentsApplication = billPaymentsApplication;
    }
    async exportable(query) {
        const filterQuery = (builder) => {
            builder.withGraphFetched('entries.bill');
            builder.withGraphFetched('branch');
        };
        const parsedQuery = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            ...query,
            page: 1,
            pageSize: constants_1.EXPORT_SIZE_LIMIT,
            filterQuery,
        };
        return this.billPaymentsApplication
            .getBillPayments(parsedQuery)
            .then((output) => output.data);
    }
};
exports.BillPaymentsExportable = BillPaymentsExportable;
exports.BillPaymentsExportable = BillPaymentsExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: BillPayment_1.BillPayment.name }),
    __metadata("design:paramtypes", [BillPaymentsApplication_service_1.BillPaymentsApplication])
], BillPaymentsExportable);
//# sourceMappingURL=BillPaymentsExportable.js.map