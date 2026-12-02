"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesModule = void 0;
const common_1 = require("@nestjs/common");
const CreateExpense_service_1 = require("./commands/CreateExpense.service");
const DeleteExpense_service_1 = require("./commands/DeleteExpense.service");
const EditExpense_service_1 = require("./commands/EditExpense.service");
const PublishExpense_service_1 = require("./commands/PublishExpense.service");
const Expenses_controller_1 = require("./Expenses.controller");
const ExpensesApplication_service_1 = require("./ExpensesApplication.service");
const GetExpense_service_1 = require("./queries/GetExpense.service");
const CommandExpenseDTO_transformer_1 = require("./commands/CommandExpenseDTO.transformer");
const CommandExpenseValidator_service_1 = require("./commands/CommandExpenseValidator.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const ExpenseGLEntries_subscriber_1 = require("./subscribers/ExpenseGLEntries.subscriber");
const ExpenseGLEntriesStorage_sevice_1 = require("./subscribers/ExpenseGLEntriesStorage.sevice");
const ExpenseGLEntries_service_1 = require("./subscribers/ExpenseGLEntries.service");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Branches_module_1 = require("../Branches/Branches.module");
const GetExpenses_service_1 = require("./queries/GetExpenses.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const ExpensesExportable_1 = require("./ExpensesExportable");
const ExpensesImportable_1 = require("./ExpensesImportable");
const BulkDeleteExpenses_service_1 = require("./BulkDeleteExpenses.service");
const ValidateBulkDeleteExpenses_service_1 = require("./ValidateBulkDeleteExpenses.service");
let ExpensesModule = class ExpensesModule {
};
exports.ExpensesModule = ExpensesModule;
exports.ExpensesModule = ExpensesModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, Ledger_module_1.LedgerModule, Branches_module_1.BranchesModule, DynamicList_module_1.DynamicListModule],
        controllers: [Expenses_controller_1.ExpensesController],
        exports: [CreateExpense_service_1.CreateExpense, ExpensesExportable_1.ExpensesExportable, ExpensesImportable_1.ExpensesImportable],
        providers: [
            CreateExpense_service_1.CreateExpense,
            CommandExpenseDTO_transformer_1.ExpenseDTOTransformer,
            CommandExpenseValidator_service_1.CommandExpenseValidator,
            EditExpense_service_1.EditExpense,
            DeleteExpense_service_1.DeleteExpense,
            PublishExpense_service_1.PublishExpense,
            GetExpense_service_1.GetExpenseService,
            ExpensesApplication_service_1.ExpensesApplication,
            ExpenseGLEntries_subscriber_1.ExpensesWriteGLSubscriber,
            ExpenseGLEntriesStorage_sevice_1.ExpenseGLEntriesStorageService,
            ExpenseGLEntries_service_1.ExpenseGLEntriesService,
            GetExpenses_service_1.GetExpensesService,
            ExpensesExportable_1.ExpensesExportable,
            ExpensesImportable_1.ExpensesImportable,
            BulkDeleteExpenses_service_1.BulkDeleteExpensesService,
            ValidateBulkDeleteExpenses_service_1.ValidateBulkDeleteExpensesService,
        ],
    })
], ExpensesModule);
//# sourceMappingURL=Expenses.module.js.map