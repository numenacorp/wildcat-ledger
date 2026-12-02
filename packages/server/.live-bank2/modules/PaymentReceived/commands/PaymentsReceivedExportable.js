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
exports.PaymentsReceivedExportable = void 0;
const common_1 = require("@nestjs/common");
const PaymentReceived_application_1 = require("../PaymentReceived.application");
const constants_1 = require("../../Export/constants");
const Exportable_1 = require("../../Export/Exportable");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const PaymentReceived_1 = require("../models/PaymentReceived");
let PaymentsReceivedExportable = class PaymentsReceivedExportable extends Exportable_1.Exportable {
    constructor(paymentReceivedApp) {
        super();
        this.paymentReceivedApp = paymentReceivedApp;
    }
    exportable(query) {
        const filterQuery = (builder) => {
            builder.withGraphFetched('entries.invoice');
            builder.withGraphFetched('branch');
        };
        const parsedQuery = {
            page: 1,
            pageSize: constants_1.EXPORT_SIZE_LIMIT,
            filterQuery,
            ...query,
        };
        return this.paymentReceivedApp
            .getPaymentsReceived(parsedQuery)
            .then((output) => output.data);
    }
};
exports.PaymentsReceivedExportable = PaymentsReceivedExportable;
exports.PaymentsReceivedExportable = PaymentsReceivedExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: PaymentReceived_1.PaymentReceived.name }),
    __metadata("design:paramtypes", [PaymentReceived_application_1.PaymentReceivesApplication])
], PaymentsReceivedExportable);
//# sourceMappingURL=PaymentsReceivedExportable.js.map