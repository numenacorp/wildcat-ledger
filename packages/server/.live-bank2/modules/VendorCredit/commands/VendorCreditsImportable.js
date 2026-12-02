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
exports.VendorCreditsImportable = void 0;
const constants_1 = require("../constants");
const common_1 = require("@nestjs/common");
const CreateVendorCredit_service_1 = require("./CreateVendorCredit.service");
const Importable_1 = require("../../Import/Importable");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const VendorCredit_1 = require("../models/VendorCredit");
let VendorCreditsImportable = class VendorCreditsImportable extends Importable_1.Importable {
    constructor(createVendorCreditService) {
        super();
        this.createVendorCreditService = createVendorCreditService;
    }
    importable(createPaymentDTO, trx) {
        return this.createVendorCreditService.newVendorCredit(createPaymentDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return constants_1.VendorCreditsSampleData;
    }
};
exports.VendorCreditsImportable = VendorCreditsImportable;
exports.VendorCreditsImportable = VendorCreditsImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: VendorCredit_1.VendorCredit.name }),
    __metadata("design:paramtypes", [CreateVendorCredit_service_1.CreateVendorCreditService])
], VendorCreditsImportable);
//# sourceMappingURL=VendorCreditsImportable.js.map