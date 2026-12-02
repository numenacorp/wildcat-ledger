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
exports.AccountsImportable = void 0;
const common_1 = require("@nestjs/common");
const Importable_1 = require("../Import/Importable");
const AccountsImportable_SampleData_1 = require("./AccountsImportable.SampleData");
const CreateAccount_service_1 = require("./CreateAccount.service");
const Import_decorator_1 = require("../Import/decorators/Import.decorator");
const Account_model_1 = require("./models/Account.model");
let AccountsImportable = class AccountsImportable extends Importable_1.Importable {
    constructor(createAccountService) {
        super();
        this.createAccountService = createAccountService;
    }
    importable(createAccountDTO, trx) {
        return this.createAccountService.createAccount(createAccountDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return AccountsImportable_SampleData_1.AccountsSampleData;
    }
};
exports.AccountsImportable = AccountsImportable;
exports.AccountsImportable = AccountsImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: Account_model_1.Account.name }),
    __metadata("design:paramtypes", [CreateAccount_service_1.CreateAccountService])
], AccountsImportable);
//# sourceMappingURL=AccountsImportable.service.js.map