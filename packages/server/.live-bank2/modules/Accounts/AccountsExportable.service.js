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
exports.AccountsExportable = void 0;
const AccountsApplication_service_1 = require("./AccountsApplication.service");
const Exportable_1 = require("../Export/Exportable");
const constants_1 = require("../Export/constants");
const Accounts_types_1 = require("./Accounts.types");
const common_1 = require("@nestjs/common");
const ExportableModel_decorator_1 = require("../Export/decorators/ExportableModel.decorator");
const Account_model_1 = require("./models/Account.model");
let AccountsExportable = class AccountsExportable extends Exportable_1.Exportable {
    constructor(accountsApplication) {
        super();
        this.accountsApplication = accountsApplication;
    }
    exportable(query) {
        const parsedQuery = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            inactiveMode: false,
            ...query,
            structure: Accounts_types_1.IAccountsStructureType.Flat,
            pageSize: constants_1.EXPORT_SIZE_LIMIT,
            page: 1,
        };
        return this.accountsApplication
            .getAccounts(parsedQuery)
            .then((output) => output.accounts);
    }
};
exports.AccountsExportable = AccountsExportable;
exports.AccountsExportable = AccountsExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: Account_model_1.Account.name }),
    (0, common_1.Global)(),
    __metadata("design:paramtypes", [AccountsApplication_service_1.AccountsApplication])
], AccountsExportable);
//# sourceMappingURL=AccountsExportable.service.js.map