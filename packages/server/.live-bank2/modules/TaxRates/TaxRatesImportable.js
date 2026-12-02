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
exports.TaxRatesImportable = void 0;
const CreateTaxRate_service_1 = require("./commands/CreateTaxRate.service");
const Importable_1 = require("../Import/Importable");
const TaxRatesImportable_SampleData_1 = require("./TaxRatesImportable.SampleData");
const common_1 = require("@nestjs/common");
let TaxRatesImportable = class TaxRatesImportable extends Importable_1.Importable {
    constructor(createTaxRateService) {
        super();
        this.createTaxRateService = createTaxRateService;
    }
    importable(createAccountDTO, trx) {
        return this.createTaxRateService.createTaxRate(createAccountDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return TaxRatesImportable_SampleData_1.TaxRatesSampleData;
    }
};
exports.TaxRatesImportable = TaxRatesImportable;
exports.TaxRatesImportable = TaxRatesImportable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateTaxRate_service_1.CreateTaxRate])
], TaxRatesImportable);
//# sourceMappingURL=TaxRatesImportable.js.map