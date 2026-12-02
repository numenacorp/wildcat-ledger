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
exports.ExpensesExportable = void 0;
const Exportable_1 = require("../Export/Exportable");
const ExpensesApplication_service_1 = require("./ExpensesApplication.service");
const constants_1 = require("../Export/constants");
const common_1 = require("@nestjs/common");
const ExportableModel_decorator_1 = require("../Export/decorators/ExportableModel.decorator");
const Expense_model_1 = require("./models/Expense.model");
let ExpensesExportable = class ExpensesExportable extends Exportable_1.Exportable {
    constructor(expensesApplication) {
        super();
        this.expensesApplication = expensesApplication;
    }
    exportable(query) {
        const filterQuery = (query) => {
            query.withGraphFetched('branch');
        };
        const parsedQuery = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            ...query,
            page: 1,
            pageSize: constants_1.EXPORT_SIZE_LIMIT,
            filterQuery,
        };
        return this.expensesApplication
            .getExpenses(parsedQuery)
            .then((output) => output.data);
    }
};
exports.ExpensesExportable = ExpensesExportable;
exports.ExpensesExportable = ExpensesExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: Expense_model_1.Expense.name }),
    __metadata("design:paramtypes", [ExpensesApplication_service_1.ExpensesApplication])
], ExpensesExportable);
//# sourceMappingURL=ExpensesExportable.js.map