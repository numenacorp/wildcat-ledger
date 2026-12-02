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
exports.TaxRatesExportable = void 0;
const ExportableModel_decorator_1 = require("../Export/decorators/ExportableModel.decorator");
const Exportable_1 = require("../Export/Exportable");
const TaxRate_model_1 = require("./models/TaxRate.model");
const TaxRate_application_1 = require("./TaxRate.application");
const common_1 = require("@nestjs/common");
let TaxRatesExportable = class TaxRatesExportable extends Exportable_1.Exportable {
    constructor(taxRatesApplication) {
        super();
        this.taxRatesApplication = taxRatesApplication;
    }
    exportable() {
        return this.taxRatesApplication.getTaxRates();
    }
};
exports.TaxRatesExportable = TaxRatesExportable;
exports.TaxRatesExportable = TaxRatesExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: TaxRate_model_1.TaxRateModel.name }),
    __metadata("design:paramtypes", [TaxRate_application_1.TaxRatesApplication])
], TaxRatesExportable);
//# sourceMappingURL=TaxRatesExportable.js.map