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
exports.SaleInvoicesImportable = void 0;
const common_1 = require("@nestjs/common");
const CreateSaleInvoice_service_1 = require("./CreateSaleInvoice.service");
const Importable_1 = require("../../Import/Importable");
const constants_1 = require("../constants");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const SaleInvoice_1 = require("../models/SaleInvoice");
let SaleInvoicesImportable = class SaleInvoicesImportable extends Importable_1.Importable {
    constructor(createInvoiceService) {
        super();
        this.createInvoiceService = createInvoiceService;
    }
    importable(createAccountDTO, trx) {
        return this.createInvoiceService.createSaleInvoice(createAccountDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return constants_1.SaleInvoicesSampleData;
    }
};
exports.SaleInvoicesImportable = SaleInvoicesImportable;
exports.SaleInvoicesImportable = SaleInvoicesImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: SaleInvoice_1.SaleInvoice.name }),
    __metadata("design:paramtypes", [CreateSaleInvoice_service_1.CreateSaleInvoice])
], SaleInvoicesImportable);
//# sourceMappingURL=SaleInvoicesImportable.js.map