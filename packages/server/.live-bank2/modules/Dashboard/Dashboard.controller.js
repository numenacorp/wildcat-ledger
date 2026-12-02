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
exports.DashboardController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const Dashboard_service_1 = require("./Dashboard.service");
const GetDashboardBootMetaResponse_dto_1 = require("./dtos/GetDashboardBootMetaResponse.dto");
let DashboardController = class DashboardController {
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
    }
    getBootMeta() {
        return this.dashboardService.getBootMeta();
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get dashboard boot metadata' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The dashboard details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(GetDashboardBootMetaResponse_dto_1.GetDashboardBootMetaResponseDto) },
    }),
    (0, common_1.Get)('boot'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getBootMeta", null);
exports.DashboardController = DashboardController = __decorate([
    (0, swagger_1.ApiTags)('Dashboard'),
    (0, common_1.Controller)('dashboard'),
    (0, swagger_1.ApiExtraModels)(GetDashboardBootMetaResponse_dto_1.GetDashboardBootMetaResponseDto),
    __metadata("design:paramtypes", [Dashboard_service_1.DashboardService])
], DashboardController);
//# sourceMappingURL=Dashboard.controller.js.map