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
exports.CustomersImportable = void 0;
const _SampleData_1 = require("./_SampleData");
const common_1 = require("@nestjs/common");
const Importable_1 = require("../Import/Importable");
const Import_decorator_1 = require("../Import/decorators/Import.decorator");
const CreateCustomer_service_1 = require("./commands/CreateCustomer.service");
const Customer_1 = require("./models/Customer");
let CustomersImportable = class CustomersImportable extends Importable_1.Importable {
    constructor(createCustomerService) {
        super();
        this.createCustomerService = createCustomerService;
    }
    async importable(createDTO, trx) {
        await this.createCustomerService.createCustomer(createDTO, trx);
    }
    sampleData() {
        return _SampleData_1.CustomersSampleData;
    }
};
exports.CustomersImportable = CustomersImportable;
exports.CustomersImportable = CustomersImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: Customer_1.Customer.name }),
    __metadata("design:paramtypes", [CreateCustomer_service_1.CreateCustomer])
], CustomersImportable);
//# sourceMappingURL=CustomersImportable.js.map