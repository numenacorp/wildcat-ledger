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
exports.PaymentsReceivedImportable = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const CreatePaymentReceived_serivce_1 = require("./CreatePaymentReceived.serivce");
const Importable_1 = require("../../Import/Importable");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const PaymentReceived_1 = require("../models/PaymentReceived");
let PaymentsReceivedImportable = class PaymentsReceivedImportable extends Importable_1.Importable {
    constructor(createPaymentReceiveService) {
        super();
        this.createPaymentReceiveService = createPaymentReceiveService;
    }
    importable(createPaymentDTO, trx) {
        return this.createPaymentReceiveService.createPaymentReceived(createPaymentDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return constants_1.PaymentsReceiveSampleData;
    }
};
exports.PaymentsReceivedImportable = PaymentsReceivedImportable;
exports.PaymentsReceivedImportable = PaymentsReceivedImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: PaymentReceived_1.PaymentReceived.name }),
    __metadata("design:paramtypes", [CreatePaymentReceived_serivce_1.CreatePaymentReceivedService])
], PaymentsReceivedImportable);
//# sourceMappingURL=PaymentsReceivedImportable.js.map