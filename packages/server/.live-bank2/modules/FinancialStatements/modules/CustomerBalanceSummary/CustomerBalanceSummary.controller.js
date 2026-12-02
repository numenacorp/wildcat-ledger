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
exports.CustomerBalanceSummaryController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const CustomerBalanceSummaryApplication_1 = require("./CustomerBalanceSummaryApplication");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const CustomerBalanceSummaryQuery_dto_1 = require("./CustomerBalanceSummaryQuery.dto");
const accept_type_1 = require("../../../../constants/accept-type");
const CustomerBalanceSummaryResponse_dto_1 = require("./CustomerBalanceSummaryResponse.dto");
const ApiCommonHeaders_1 = require("../../../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../../../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../../../Roles/Permission.guard");
const Authorization_guard_1 = require("../../../Roles/Authorization.guard");
const Roles_types_1 = require("../../../Roles/Roles.types");
const Report_types_1 = require("../../types/Report.types");
let CustomerBalanceSummaryController = class CustomerBalanceSummaryController {
    constructor(customerBalanceSummaryApp) {
        this.customerBalanceSummaryApp = customerBalanceSummaryApp;
    }
    async customerBalanceSummary(filter, res, acceptHeader) {
        const accept = acceptHeader || '';
        if (accept.includes(accept_type_1.AcceptType.ApplicationXlsx)) {
            const buffer = await this.customerBalanceSummaryApp.xlsx(filter);
            res.setHeader('Content-Disposition', 'attachment; filename=output.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationCsv)) {
            const buffer = await this.customerBalanceSummaryApp.csv(filter);
            res.setHeader('Content-Disposition', 'attachment; filename=output.csv');
            res.setHeader('Content-Type', 'text/csv');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationJsonTable)) {
            return this.customerBalanceSummaryApp.table(filter);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const buffer = await this.customerBalanceSummaryApp.pdf(filter);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': buffer.length,
            });
            res.send(buffer);
        }
        else {
            return this.customerBalanceSummaryApp.sheet(filter);
        }
    }
};
exports.CustomerBalanceSummaryController = CustomerBalanceSummaryController;
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Report_types_1.ReportsAction.READ_CUSTOMERS_SUMMARY_BALANCE, Roles_types_1.AbilitySubject.Report),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Customer balance summary report',
        content: {
            [accept_type_1.AcceptType.ApplicationJson]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(CustomerBalanceSummaryResponse_dto_1.CustomerBalanceSummaryResponseDto) },
            },
            [accept_type_1.AcceptType.ApplicationJsonTable]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(CustomerBalanceSummaryResponse_dto_1.CustomerBalanceSummaryTableResponseDto) },
            },
        },
    }),
    (0, swagger_1.ApiOperation)({ summary: 'Get customer balance summary report' }),
    (0, swagger_1.ApiQuery)({
        name: 'numberFormat',
        required: false,
        description: 'Number formatting options (serialized as bracket notation, e.g. numberFormat[precision]=2)',
        schema: { $ref: (0, swagger_1.getSchemaPath)(NumberFormatQuery_dto_1.NumberFormatQueryDto) },
    }),
    (0, swagger_1.ApiProduces)(accept_type_1.AcceptType.ApplicationJson, accept_type_1.AcceptType.ApplicationJsonTable, accept_type_1.AcceptType.ApplicationPdf, accept_type_1.AcceptType.ApplicationXlsx, accept_type_1.AcceptType.ApplicationCsv),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __param(2, (0, common_1.Headers)('accept')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CustomerBalanceSummaryQuery_dto_1.CustomerBalanceSummaryQueryDto, Object, String]),
    __metadata("design:returntype", Promise)
], CustomerBalanceSummaryController.prototype, "customerBalanceSummary", null);
exports.CustomerBalanceSummaryController = CustomerBalanceSummaryController = __decorate([
    (0, common_1.Controller)('/reports/customer-balance-summary'),
    (0, swagger_1.ApiTags)('Reports'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(CustomerBalanceSummaryResponse_dto_1.CustomerBalanceSummaryResponseDto, CustomerBalanceSummaryResponse_dto_1.CustomerBalanceSummaryTableResponseDto, NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [CustomerBalanceSummaryApplication_1.CustomerBalanceSummaryApplication])
], CustomerBalanceSummaryController);
//# sourceMappingURL=CustomerBalanceSummary.controller.js.map