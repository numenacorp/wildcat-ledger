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
exports.SaleEstimatesImportable = void 0;
const CreateSaleEstimate_service_1 = require("./commands/CreateSaleEstimate.service");
const constants_1 = require("./constants");
const common_1 = require("@nestjs/common");
const Importable_1 = require("../Import/Importable");
const Import_decorator_1 = require("../Import/decorators/Import.decorator");
const SaleEstimate_1 = require("./models/SaleEstimate");
let SaleEstimatesImportable = class SaleEstimatesImportable extends Importable_1.Importable {
    constructor(createEstimateService) {
        super();
        this.createEstimateService = createEstimateService;
    }
    importable(createEstimateDTO, trx) {
        return this.createEstimateService.createEstimate(createEstimateDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return constants_1.SaleEstimatesSampleData;
    }
};
exports.SaleEstimatesImportable = SaleEstimatesImportable;
exports.SaleEstimatesImportable = SaleEstimatesImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: SaleEstimate_1.SaleEstimate.name }),
    __metadata("design:paramtypes", [CreateSaleEstimate_service_1.CreateSaleEstimate])
], SaleEstimatesImportable);
//# sourceMappingURL=SaleEstimatesImportable.js.map