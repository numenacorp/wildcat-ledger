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
exports.SaleReceiptsImportable = void 0;
const common_1 = require("@nestjs/common");
const CreateSaleReceipt_service_1 = require("./CreateSaleReceipt.service");
const Importable_1 = require("../../Import/Importable");
const constants_1 = require("../constants");
let SaleReceiptsImportable = class SaleReceiptsImportable extends Importable_1.Importable {
    constructor(createReceiptService) {
        super();
        this.createReceiptService = createReceiptService;
    }
    importable(createAccountDTO, trx) {
        return this.createReceiptService.createSaleReceipt(createAccountDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return constants_1.SaleReceiptsSampleData;
    }
};
exports.SaleReceiptsImportable = SaleReceiptsImportable;
exports.SaleReceiptsImportable = SaleReceiptsImportable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateSaleReceipt_service_1.CreateSaleReceipt])
], SaleReceiptsImportable);
//# sourceMappingURL=SaleReceiptsImportable.js.map