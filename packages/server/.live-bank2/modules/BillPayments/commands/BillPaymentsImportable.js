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
exports.BillPaymentsImportable = void 0;
const common_1 = require("@nestjs/common");
const CreateBillPayment_service_1 = require("./CreateBillPayment.service");
const Importable_1 = require("../../Import/Importable");
const constants_1 = require("../constants");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const BillPayment_1 = require("../models/BillPayment");
let BillPaymentsImportable = class BillPaymentsImportable extends Importable_1.Importable {
    constructor(createBillPaymentService) {
        super();
        this.createBillPaymentService = createBillPaymentService;
    }
    importable(billPaymentDTO, trx) {
        return this.createBillPaymentService.createBillPayment(billPaymentDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return constants_1.BillsPaymentsSampleData;
    }
};
exports.BillPaymentsImportable = BillPaymentsImportable;
exports.BillPaymentsImportable = BillPaymentsImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: BillPayment_1.BillPayment.name }),
    __metadata("design:paramtypes", [CreateBillPayment_service_1.CreateBillPaymentService])
], BillPaymentsImportable);
//# sourceMappingURL=BillPaymentsImportable.js.map