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
exports.TransactionsByVendorController = void 0;
const common_1 = require("@nestjs/common");
const accept_type_1 = require("../../../../constants/accept-type");
const TransactionsByVendorApplication_1 = require("./TransactionsByVendorApplication");
const swagger_1 = require("@nestjs/swagger");
const TransactionsByVendorResponse_dto_1 = require("./TransactionsByVendorResponse.dto");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const TransactionsByVendorQuery_dto_1 = require("./TransactionsByVendorQuery.dto");
const ApiCommonHeaders_1 = require("../../../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../../../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../../../Roles/Permission.guard");
const Authorization_guard_1 = require("../../../Roles/Authorization.guard");
const Roles_types_1 = require("../../../Roles/Roles.types");
const Report_types_1 = require("../../types/Report.types");
let TransactionsByVendorController = class TransactionsByVendorController {
    constructor(transactionsByVendorsApp) {
        this.transactionsByVendorsApp = transactionsByVendorsApp;
    }
    async transactionsByVendor(filter, res, acceptHeader) {
        const accept = acceptHeader || '';
        if (accept.includes(accept_type_1.AcceptType.ApplicationXlsx)) {
            const buffer = await this.transactionsByVendorsApp.xlsx(filter);
            res.setHeader('Content-Type', 'application/vnd.openxmlformats');
            res.setHeader('Content-Disposition', 'attachment; filename=report.xlsx');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationCsv)) {
            const buffer = await this.transactionsByVendorsApp.csv(filter);
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', 'attachment; filename=report.csv');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationJsonTable)) {
            return this.transactionsByVendorsApp.table(filter);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const pdfContent = await this.transactionsByVendorsApp.pdf(filter);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
            });
            res.send(pdfContent);
        }
        else {
            return this.transactionsByVendorsApp.sheet(filter);
        }
    }
};
exports.TransactionsByVendorController = TransactionsByVendorController;
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Report_types_1.ReportsAction.READ_VENDORS_TRANSACTIONS, Roles_types_1.AbilitySubject.Report),
    (0, swagger_1.ApiOperation)({ summary: 'Get transactions by vendor' }),
    (0, swagger_1.ApiQuery)({
        name: 'numberFormat',
        required: false,
        description: 'Number formatting options (serialized as bracket notation, e.g. numberFormat[precision]=2)',
        schema: { $ref: (0, swagger_1.getSchemaPath)(NumberFormatQuery_dto_1.NumberFormatQueryDto) },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Transactions by vendor',
        content: {
            [accept_type_1.AcceptType.ApplicationJson]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(TransactionsByVendorResponse_dto_1.TransactionsByVendorResponseDto) },
            },
            [accept_type_1.AcceptType.ApplicationJsonTable]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(TransactionsByVendorResponse_dto_1.TransactionsByVendorTableResponseDto) },
            },
        },
    }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __param(2, (0, common_1.Headers)('accept')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [TransactionsByVendorQuery_dto_1.TransactionsByVendorQueryDto, Object, String]),
    __metadata("design:returntype", Promise)
], TransactionsByVendorController.prototype, "transactionsByVendor", null);
exports.TransactionsByVendorController = TransactionsByVendorController = __decorate([
    (0, common_1.Controller)('/reports/transactions-by-vendors'),
    (0, swagger_1.ApiTags)('Reports'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(TransactionsByVendorResponse_dto_1.TransactionsByVendorResponseDto, TransactionsByVendorResponse_dto_1.TransactionsByVendorTableResponseDto, NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [TransactionsByVendorApplication_1.TransactionsByVendorApplication])
], TransactionsByVendorController);
//# sourceMappingURL=TransactionsByVendor.controller.js.map