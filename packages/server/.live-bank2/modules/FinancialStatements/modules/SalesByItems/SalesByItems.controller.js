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
exports.SalesByItemsController = void 0;
const common_1 = require("@nestjs/common");
const accept_type_1 = require("../../../../constants/accept-type");
const SalesByItemsApplication_1 = require("./SalesByItemsApplication");
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const SalesByItemsQuery_dto_1 = require("./SalesByItemsQuery.dto");
const SalesByItemsResponse_dto_1 = require("./SalesByItemsResponse.dto");
const ApiCommonHeaders_1 = require("../../../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../../../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../../../Roles/Permission.guard");
const Authorization_guard_1 = require("../../../Roles/Authorization.guard");
const Roles_types_1 = require("../../../Roles/Roles.types");
const Report_types_1 = require("../../types/Report.types");
let SalesByItemsController = class SalesByItemsController {
    constructor(salesByItemsApp) {
        this.salesByItemsApp = salesByItemsApp;
    }
    async salesByitems(filter, res, acceptHeader) {
        const accept = acceptHeader || '';
        if (accept.includes(accept_type_1.AcceptType.ApplicationCsv)) {
            const buffer = await this.salesByItemsApp.csv(filter);
            res.setHeader('Content-Disposition', 'attachment; filename=output.csv');
            res.setHeader('Content-Type', 'text/csv');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationJsonTable)) {
            return this.salesByItemsApp.table(filter);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationXlsx)) {
            const buffer = this.salesByItemsApp.xlsx(filter);
            res.setHeader('Content-Disposition', 'attachment; filename=output.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const pdfContent = await this.salesByItemsApp.pdf(filter);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
            });
            res.send(pdfContent);
        }
        else {
            return this.salesByItemsApp.sheet(filter);
        }
    }
};
exports.SalesByItemsController = SalesByItemsController;
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Report_types_1.ReportsAction.READ_SALES_BY_ITEMS, Roles_types_1.AbilitySubject.Report),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Sales by items report',
        content: {
            [accept_type_1.AcceptType.ApplicationJson]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(SalesByItemsResponse_dto_1.SalesByItemsResponseDto) },
            },
            [accept_type_1.AcceptType.ApplicationJsonTable]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(SalesByItemsResponse_dto_1.SalesByItemsTableResponseDto) },
            },
        },
    }),
    (0, swagger_1.ApiOperation)({
        summary: 'Sales by items report',
        description: 'Retrieves the sales by items report.',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'numberFormat',
        required: false,
        description: 'Number formatting options (serialized as bracket notation, e.g. numberFormat[precision]=2)',
        schema: { $ref: (0, swagger_1.getSchemaPath)(NumberFormatQuery_dto_1.NumberFormatQueryDto) },
    }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __param(2, (0, common_1.Headers)('accept')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SalesByItemsQuery_dto_1.SalesByItemsQueryDto, Object, String]),
    __metadata("design:returntype", Promise)
], SalesByItemsController.prototype, "salesByitems", null);
exports.SalesByItemsController = SalesByItemsController = __decorate([
    (0, common_1.Controller)('/reports/sales-by-items'),
    (0, swagger_1.ApiTags)('Reports'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(SalesByItemsResponse_dto_1.SalesByItemsResponseDto, SalesByItemsResponse_dto_1.SalesByItemsTableResponseDto, NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [SalesByItemsApplication_1.SalesByItemsApplication])
], SalesByItemsController);
//# sourceMappingURL=SalesByItems.controller.js.map