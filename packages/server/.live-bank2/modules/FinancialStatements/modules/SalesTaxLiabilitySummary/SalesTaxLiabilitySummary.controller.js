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
exports.SalesTaxLiabilitySummaryController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const accept_type_1 = require("../../../../constants/accept-type");
const SalesTaxLiabilitySummaryApplication_1 = require("./SalesTaxLiabilitySummaryApplication");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const SalesTaxLiabilityQuery_dto_1 = require("./dtos/SalesTaxLiabilityQuery.dto");
const SalesTaxLiabilitySummaryResponse_dto_1 = require("./SalesTaxLiabilitySummaryResponse.dto");
const ApiCommonHeaders_1 = require("../../../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../../../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../../../Roles/Permission.guard");
const Authorization_guard_1 = require("../../../Roles/Authorization.guard");
const Roles_types_1 = require("../../../Roles/Roles.types");
const Report_types_1 = require("../../types/Report.types");
const SalesTaxFeatureGuard_1 = require("../../../TaxRates/SalesTaxFeatureGuard");
let SalesTaxLiabilitySummaryController = class SalesTaxLiabilitySummaryController {
    constructor(salesTaxLiabilitySummaryApp) {
        this.salesTaxLiabilitySummaryApp = salesTaxLiabilitySummaryApp;
    }
    async getSalesTaxLiabilitySummary(query, res, acceptHeader) {
        const accept = acceptHeader || '';
        if (accept.includes(accept_type_1.AcceptType.ApplicationJsonTable)) {
            return this.salesTaxLiabilitySummaryApp.table(query);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationXlsx)) {
            const buffer = await this.salesTaxLiabilitySummaryApp.xlsx(query);
            res.setHeader('Content-Disposition', 'attachment; filename=output.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationCsv)) {
            const buffer = await this.salesTaxLiabilitySummaryApp.csv(query);
            res.setHeader('Content-Disposition', 'attachment; filename=output.csv');
            res.setHeader('Content-Type', 'text/csv');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const pdfContent = await this.salesTaxLiabilitySummaryApp.pdf(query);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
            });
            res.status(200).send(pdfContent);
        }
        else {
            return this.salesTaxLiabilitySummaryApp.sheet(query);
        }
    }
};
exports.SalesTaxLiabilitySummaryController = SalesTaxLiabilitySummaryController;
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Report_types_1.ReportsAction.READ_SALES_TAX_LIABILITY_SUMMARY, Roles_types_1.AbilitySubject.Report),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sales tax liability summary report',
        content: {
            [accept_type_1.AcceptType.ApplicationJson]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(SalesTaxLiabilitySummaryResponse_dto_1.SalesTaxLiabilitySummaryResponseDto) },
            },
            [accept_type_1.AcceptType.ApplicationJsonTable]: {
                schema: {
                    $ref: (0, swagger_1.getSchemaPath)(SalesTaxLiabilitySummaryResponse_dto_1.SalesTaxLiabilitySummaryTableResponseDto),
                },
            },
        },
    }),
    (0, swagger_1.ApiOperation)({ summary: 'Get sales tax liability summary report' }),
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
    __metadata("design:paramtypes", [SalesTaxLiabilityQuery_dto_1.SalesTaxLiabilitySummaryQueryDto, Object, String]),
    __metadata("design:returntype", Promise)
], SalesTaxLiabilitySummaryController.prototype, "getSalesTaxLiabilitySummary", null);
exports.SalesTaxLiabilitySummaryController = SalesTaxLiabilitySummaryController = __decorate([
    (0, common_1.Controller)('/reports/sales-tax-liability-summary'),
    (0, swagger_1.ApiTags)('Reports'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(SalesTaxLiabilitySummaryResponse_dto_1.SalesTaxLiabilitySummaryResponseDto, SalesTaxLiabilitySummaryResponse_dto_1.SalesTaxLiabilitySummaryTableResponseDto, NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard, SalesTaxFeatureGuard_1.SalesTaxFeatureGuard),
    __metadata("design:paramtypes", [SalesTaxLiabilitySummaryApplication_1.SalesTaxLiabilitySummaryApplication])
], SalesTaxLiabilitySummaryController);
//# sourceMappingURL=SalesTaxLiabilitySummary.controller.js.map