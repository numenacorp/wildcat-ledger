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
exports.ViewsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const GetResourceViews_service_1 = require("./GetResourceViews.service");
const ViewResponse_dto_1 = require("./dtos/ViewResponse.dto");
let ViewsController = class ViewsController {
    constructor(getResourceViewsService) {
        this.getResourceViewsService = getResourceViewsService;
    }
    async getResourceViews(resourceModel) {
        const views = await this.getResourceViewsService.getResourceViews(resourceModel);
        return views;
    }
};
exports.ViewsController = ViewsController;
__decorate([
    (0, common_1.Get)('/resource/:resourceModel'),
    (0, swagger_1.ApiParam)({
        name: 'resourceModel',
        description: 'The resource model to get views for',
        type: String,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Specific resource views',
        schema: { $ref: (0, swagger_1.getSchemaPath)(ViewResponse_dto_1.ViewResponseDto) },
    }),
    (0, swagger_1.ApiOperation)({ summary: 'Get the given resource views' }),
    __param(0, (0, common_1.Param)('resourceModel')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ViewsController.prototype, "getResourceViews", null);
exports.ViewsController = ViewsController = __decorate([
    (0, common_1.Controller)('views'),
    (0, swagger_1.ApiTags)('Views'),
    (0, swagger_1.ApiExtraModels)(ViewResponse_dto_1.ViewResponseDto),
    __metadata("design:paramtypes", [GetResourceViews_service_1.GetResourceViewsService])
], ViewsController);
//# sourceMappingURL=Views.controller.js.map