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
exports.BillsImportable = void 0;
const CreateBill_service_1 = require("./CreateBill.service");
const Bills_constants_1 = require("../Bills.constants");
const common_1 = require("@nestjs/common");
const Importable_1 = require("../../Import/Importable");
let BillsImportable = class BillsImportable extends Importable_1.Importable {
    constructor(createBillService) {
        super();
        this.createBillService = createBillService;
    }
    importable(createBillDto, trx) {
        return this.createBillService.createBill(createBillDto, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return Bills_constants_1.BillsSampleData;
    }
};
exports.BillsImportable = BillsImportable;
exports.BillsImportable = BillsImportable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateBill_service_1.CreateBill])
], BillsImportable);
//# sourceMappingURL=BillsImportable.js.map