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
exports.ExportController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const accept_type_1 = require("../../constants/accept-type");
const ExportQuery_dto_1 = require("./dtos/ExportQuery.dto");
const ExportService_1 = require("./ExportService");
const Export_utils_1 = require("./Export.utils");
let ExportController = class ExportController {
    constructor(exportResourceApp) {
        this.exportResourceApp = exportResourceApp;
    }
    async export(query, res, acceptHeader) {
        const applicationFormat = (0, Export_utils_1.convertAcceptFormatToFormat)(acceptHeader);
        const data = await this.exportResourceApp.export(query.resource, applicationFormat);
        if (acceptHeader.includes(accept_type_1.AcceptType.ApplicationCsv)) {
            res.setHeader('Content-Disposition', 'attachment; filename=output.csv');
            res.setHeader('Content-Type', 'text/csv');
            res.send(data);
        }
        else if (acceptHeader.includes(accept_type_1.AcceptType.ApplicationXlsx)) {
            res.setHeader('Content-Disposition', 'attachment; filename=output.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.send(data);
        }
        else if (acceptHeader.includes(accept_type_1.AcceptType.ApplicationPdf)) {
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': data.length,
            });
            res.send(data);
        }
    }
};
exports.ExportController = ExportController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves exported the given resource.' }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __param(2, (0, common_1.Headers)('accept')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ExportQuery_dto_1.ExportQuery, Object, String]),
    __metadata("design:returntype", Promise)
], ExportController.prototype, "export", null);
exports.ExportController = ExportController = __decorate([
    (0, common_1.Controller)('/export'),
    (0, swagger_1.ApiTags)('Export'),
    __metadata("design:paramtypes", [ExportService_1.ExportResourceService])
], ExportController);
//# sourceMappingURL=Export.controller.js.map