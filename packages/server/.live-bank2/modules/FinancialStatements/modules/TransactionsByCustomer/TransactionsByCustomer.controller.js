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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsByCustomerController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const TransactionsByCustomerResponse_dto_1 = require("./TransactionsByCustomerResponse.dto");
const TransactionsByCustomersApplication_1 = require("./TransactionsByCustomersApplication");
const accept_type_1 = require("../../../../constants/accept-type");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const TransactionsByCustomerQuery_dto_1 = require("./TransactionsByCustomerQuery.dto");
const ApiCommonHeaders_1 = require("../../../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../../../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../../../Roles/Permission.guard");
const Authorization_guard_1 = require("../../../Roles/Authorization.guard");
const Roles_types_1 = require("../../../Roles/Roles.types");
const Report_types_1 = require("../../types/Report.types");
let TransactionsByCustomerController = class TransactionsByCustomerController {
    constructor(transactionsByCustomersApp) {
        this.transactionsByCustomersApp = transactionsByCustomersApp;
    }
    async transactionsByCustomer(filter, res, acceptHeader) {
        const accept = acceptHeader || '';
        if (accept.includes(accept_type_1.AcceptType.ApplicationJsonTable)) {
            return this.transactionsByCustomersApp.table(filter);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationCsv)) {
            const csv = await this.transactionsByCustomersApp.csv(filter);
            res.setHeader('Content-Disposition', 'attachment; filename=output.csv');
            res.setHeader('Content-Type', 'text/csv');
            res.send(csv);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationXlsx)) {
            const buffer = await this.transactionsByCustomersApp.xlsx(filter);
            res.setHeader('Content-Disposition', 'attachment; filename=output.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const pdfContent = await this.transactionsByCustomersApp.pdf(filter);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
            });
            res.send(pdfContent);
        }
        else {
            return this.transactionsByCustomersApp.sheet(filter);
        }
    }
};
exports.TransactionsByCustomerController = TransactionsByCustomerController;
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Report_types_1.ReportsAction.READ_CUSTOMERS_TRANSACTIONS, Roles_types_1.AbilitySubject.Report),
    (0, swagger_1.ApiOperation)({ summary: 'Get transactions by customer' }),
    (0, swagger_1.ApiQuery)({
        name: 'numberFormat',
        required: false,
        description: 'Number formatting options (serialized as bracket notation, e.g. numberFormat[precision]=2)',
        schema: { $ref: (0, swagger_1.getSchemaPath)(NumberFormatQuery_dto_1.NumberFormatQueryDto) },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Transactions by customer',
        content: {
            [accept_type_1.AcceptType.ApplicationJson]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(TransactionsByCustomerResponse_dto_1.TransactionsByCustomerResponseDto) },
            },
            [accept_type_1.AcceptType.ApplicationJsonTable]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(TransactionsByCustomerResponse_dto_1.TransactionsByCustomerTableResponseDto) },
            },
        },
    }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __param(2, (0, common_1.Headers)('accept')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [TransactionsByCustomerQuery_dto_1.TransactionsByCustomerQueryDto, Object, String]),
    __metadata("design:returntype", Promise)
], TransactionsByCustomerController.prototype, "transactionsByCustomer", null);
exports.TransactionsByCustomerController = TransactionsByCustomerController = __decorate([
    (0, common_1.Controller)('/reports/transactions-by-customers'),
    (0, swagger_1.ApiTags)('Reports'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(TransactionsByCustomerResponse_dto_1.TransactionsByCustomerResponseDto, TransactionsByCustomerResponse_dto_1.TransactionsByCustomerTableResponseDto, NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [TransactionsByCustomersApplication_1.TransactionsByCustomerApplication])
], TransactionsByCustomerController);
//# sourceMappingURL=TransactionsByCustomer.controller.js.map