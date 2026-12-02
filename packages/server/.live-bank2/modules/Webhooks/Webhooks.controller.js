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
exports.WebhooksController = void 0;
const common_1 = require("@nestjs/common");
const Webhooks_application_1 = require("./Webhooks.application");
const swagger_1 = require("@nestjs/swagger");
const Webhook_dto_1 = require("./dtos/Webhook.dto");
const WebhookResponse_dto_1 = require("./dtos/WebhookResponse.dto");
const WebhookDeliveryResponse_dto_1 = require("./dtos/WebhookDeliveryResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Webhooks_types_1 = require("./Webhooks.types");
let WebhooksController = class WebhooksController {
    constructor(webhooksApplication) {
        this.webhooksApplication = webhooksApplication;
    }
    createWebhook(dto) {
        return this.webhooksApplication.createWebhook(dto);
    }
    editWebhook(webhookId, dto) {
        return this.webhooksApplication.editWebhook(webhookId, dto);
    }
    deleteWebhook(webhookId) {
        return this.webhooksApplication.deleteWebhook(webhookId);
    }
    getWebhook(webhookId) {
        return this.webhooksApplication.getWebhook(webhookId);
    }
    getWebhooks(filterBy, page, pageSize) {
        return this.webhooksApplication.getWebhooks(filterBy, page, pageSize);
    }
    toggleWebhookActive(webhookId) {
        return this.webhooksApplication.toggleWebhookActive(webhookId);
    }
    getWebhookDeliveries(webhookId, page, pageSize) {
        return this.webhooksApplication.getWebhookDeliveries(webhookId, page, pageSize);
    }
};
exports.WebhooksController = WebhooksController;
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Webhooks_types_1.WebhookAction.Create, Roles_types_1.AbilitySubject.Webhook),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new webhook.' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The webhook has been successfully created.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(WebhookResponse_dto_1.WebhookResponseDto) },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Webhook_dto_1.CreateWebhookDto]),
    __metadata("design:returntype", void 0)
], WebhooksController.prototype, "createWebhook", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Webhooks_types_1.WebhookAction.Edit, Roles_types_1.AbilitySubject.Webhook),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given webhook.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The webhook has been successfully updated.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(WebhookResponse_dto_1.WebhookResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Webhook_dto_1.EditWebhookDto]),
    __metadata("design:returntype", void 0)
], WebhooksController.prototype, "editWebhook", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Webhooks_types_1.WebhookAction.Delete, Roles_types_1.AbilitySubject.Webhook),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given webhook.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The webhook has been successfully deleted.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(WebhookResponse_dto_1.WebhookResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], WebhooksController.prototype, "deleteWebhook", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Webhooks_types_1.WebhookAction.View, Roles_types_1.AbilitySubject.Webhook),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the webhook details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The webhook details have been successfully retrieved.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(WebhookResponse_dto_1.WebhookResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], WebhooksController.prototype, "getWebhook", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Webhooks_types_1.WebhookAction.View, Roles_types_1.AbilitySubject.Webhook),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the webhooks list.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The webhooks have been successfully retrieved.',
        schema: {
            type: 'object',
            properties: {
                data: {
                    type: 'array',
                    items: { $ref: (0, swagger_1.getSchemaPath)(WebhookResponse_dto_1.WebhookResponseDto) },
                },
                pagination: {
                    type: 'object',
                    properties: {
                        total: { type: 'number' },
                        page: { type: 'number' },
                        pageSize: { type: 'number' },
                    },
                },
            },
        },
    }),
    __param(0, (0, common_1.Query)('filter_by')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('page_size')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number]),
    __metadata("design:returntype", void 0)
], WebhooksController.prototype, "getWebhooks", null);
__decorate([
    (0, common_1.Post)(':id/toggle'),
    (0, RequirePermission_decorator_1.RequirePermission)(Webhooks_types_1.WebhookAction.Edit, Roles_types_1.AbilitySubject.Webhook),
    (0, swagger_1.ApiOperation)({ summary: 'Toggle the webhook active state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The webhook active state has been toggled.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(WebhookResponse_dto_1.WebhookResponseDto) },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], WebhooksController.prototype, "toggleWebhookActive", null);
__decorate([
    (0, common_1.Get)(':id/deliveries'),
    (0, RequirePermission_decorator_1.RequirePermission)(Webhooks_types_1.WebhookAction.View, Roles_types_1.AbilitySubject.Webhook),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the webhook delivery logs.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The delivery logs have been successfully retrieved.',
        schema: {
            type: 'object',
            properties: {
                data: {
                    type: 'array',
                    items: { $ref: (0, swagger_1.getSchemaPath)(WebhookDeliveryResponse_dto_1.WebhookDeliveryResponseDto) },
                },
                pagination: {
                    type: 'object',
                    properties: {
                        total: { type: 'number' },
                        page: { type: 'number' },
                        pageSize: { type: 'number' },
                    },
                },
            },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('page_size')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Number]),
    __metadata("design:returntype", void 0)
], WebhooksController.prototype, "getWebhookDeliveries", null);
exports.WebhooksController = WebhooksController = __decorate([
    (0, common_1.Controller)('webhooks'),
    (0, swagger_1.ApiTags)('Webhooks'),
    (0, swagger_1.ApiExtraModels)(WebhookResponse_dto_1.WebhookResponseDto, WebhookDeliveryResponse_dto_1.WebhookDeliveryResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [Webhooks_application_1.WebhooksApplication])
], WebhooksController);
//# sourceMappingURL=Webhooks.controller.js.map