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
exports.ResourceController = void 0;
const common_1 = require("@nestjs/common");
const ResourceService_1 = require("./ResourceService");
const swagger_1 = require("@nestjs/swagger");
const ResourceMetaResponse_dto_1 = require("./dtos/ResourceMetaResponse.dto");
let ResourceController = class ResourceController {
    constructor(resourcesService) {
        this.resourcesService = resourcesService;
    }
    getResourceMeta(resourceModel) {
        const resourceMeta = this.resourcesService.getResourceMeta(resourceModel);
        return this.resourcesService.localizeResourceMeta(resourceMeta);
    }
};
exports.ResourceController = ResourceController;
__decorate([
    (0, common_1.Get)('/:resourceModel/meta'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the resource meta' }),
    (0, swagger_1.ApiParam)({
        name: 'resourceModel',
        description: 'The resource model name (e.g., SaleInvoice, Customer, Item)',
        example: 'SaleInvoice',
        required: true,
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Retrieves the resource meta',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(ResourceMetaResponse_dto_1.ResourceMetaResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('resourceModel')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", ResourceMetaResponse_dto_1.ResourceMetaResponseDto)
], ResourceController.prototype, "getResourceMeta", null);
exports.ResourceController = ResourceController = __decorate([
    (0, common_1.Controller)('resources'),
    (0, swagger_1.ApiTags)('resources'),
    (0, swagger_1.ApiExtraModels)(ResourceMetaResponse_dto_1.ResourceMetaResponseDto),
    __metadata("design:paramtypes", [ResourceService_1.ResourceService])
], ResourceController);
//# sourceMappingURL=Resource.controller.js.map