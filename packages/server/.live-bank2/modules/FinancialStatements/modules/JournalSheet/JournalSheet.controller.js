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
exports.JournalSheetController = void 0;
const common_1 = require("@nestjs/common");
const accept_type_1 = require("../../../../constants/accept-type");
const JournalSheetApplication_1 = require("./JournalSheetApplication");
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const JournalSheetQuery_dto_1 = require("./JournalSheetQuery.dto");
const JournalSheet_swagger_1 = require("./JournalSheet.swagger");
const JournalSheetResponse_dto_1 = require("./JournalSheetResponse.dto");
const ApiCommonHeaders_1 = require("../../../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../../../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../../../Roles/Permission.guard");
const Authorization_guard_1 = require("../../../Roles/Authorization.guard");
const Roles_types_1 = require("../../../Roles/Roles.types");
const Report_types_1 = require("../../types/Report.types");
let JournalSheetController = class JournalSheetController {
    constructor(journalSheetApp) {
        this.journalSheetApp = journalSheetApp;
    }
    async journalSheet(query, res, acceptHeader) {
        const accept = acceptHeader || '';
        if (accept.includes(accept_type_1.AcceptType.ApplicationJsonTable)) {
            return this.journalSheetApp.table(query);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationCsv)) {
            const buffer = await this.journalSheetApp.csv(query);
            res.setHeader('Content-Disposition', 'attachment; filename=output.csv');
            res.setHeader('Content-Type', 'text/csv');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationXlsx)) {
            const buffer = await this.journalSheetApp.xlsx(query);
            res.setHeader('Content-Disposition', 'attachment; filename=output.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.send(buffer);
        }
        else if (accept.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            const pdfContent = await this.journalSheetApp.pdf(query);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfContent.length,
            });
            res.send(pdfContent);
        }
        else {
            return this.journalSheetApp.sheet(query);
        }
    }
};
exports.JournalSheetController = JournalSheetController;
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Report_types_1.ReportsAction.READ_JOURNAL, Roles_types_1.AbilitySubject.Report),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Journal report',
        content: {
            [accept_type_1.AcceptType.ApplicationJson]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(JournalSheetResponse_dto_1.JournalSheetResponseDto) },
                example: JournalSheet_swagger_1.JournalSheetResponseExample,
            },
            [accept_type_1.AcceptType.ApplicationJsonTable]: {
                schema: { $ref: (0, swagger_1.getSchemaPath)(JournalSheetResponse_dto_1.JournalSheetTableResponseDto) },
            },
        },
    }),
    (0, swagger_1.ApiOperation)({ summary: 'Journal report' }),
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
    __metadata("design:paramtypes", [JournalSheetQuery_dto_1.JournalSheetQueryDto, Object, String]),
    __metadata("design:returntype", Promise)
], JournalSheetController.prototype, "journalSheet", null);
exports.JournalSheetController = JournalSheetController = __decorate([
    (0, common_1.Controller)('/reports/journal'),
    (0, swagger_1.ApiTags)('Reports'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    (0, swagger_1.ApiExtraModels)(JournalSheetResponse_dto_1.JournalSheetResponseDto, JournalSheetResponse_dto_1.JournalSheetTableResponseDto, NumberFormatQuery_dto_1.NumberFormatQueryDto),
    __metadata("design:paramtypes", [JournalSheetApplication_1.JournalSheetApplication])
], JournalSheetController);
//# sourceMappingURL=JournalSheet.controller.js.map