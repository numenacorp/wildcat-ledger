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
exports.BranchesController = void 0;
const common_1 = require("@nestjs/common");
const BranchesApplication_service_1 = require("./BranchesApplication.service");
const Branch_dto_1 = require("./dtos/Branch.dto");
const swagger_1 = require("@nestjs/swagger");
const BranchResponse_dto_1 = require("./dtos/BranchResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let BranchesController = class BranchesController {
    constructor(branchesApplication) {
        this.branchesApplication = branchesApplication;
    }
    getBranches() {
        return this.branchesApplication.getBranches();
    }
    getBranch(id) {
        return this.branchesApplication.getBranch(Number(id));
    }
    createBranch(createBranchDTO) {
        return this.branchesApplication.createBranch(createBranchDTO);
    }
    editBranch(id, editBranchDTO) {
        return this.branchesApplication.editBranch(Number(id), editBranchDTO);
    }
    deleteBranch(id) {
        return this.branchesApplication.deleteBranch(Number(id));
    }
    async activateBranches() {
        await this.branchesApplication.activateBranches();
        return {
            code: 200,
            message: 'The branches activated successfully.',
        };
    }
    markBranchAsPrimary(id) {
        return this.branchesApplication.markBranchAsPrimary(Number(id));
    }
};
exports.BranchesController = BranchesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the branches.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The branches have been successfully retrieved.',
        schema: {
            type: 'array',
            items: {
                $ref: (0, swagger_1.getSchemaPath)(BranchResponse_dto_1.BranchResponseDto),
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "getBranches", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the branch details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The branch details have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BranchResponse_dto_1.BranchResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The branch not found.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "getBranch", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new branch.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The branch has been successfully created.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BranchResponse_dto_1.BranchResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The branch not found.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Branch_dto_1.CreateBranchDto]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "createBranch", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given branch.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The branch has been successfully edited.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BranchResponse_dto_1.BranchResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The branch not found.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Branch_dto_1.EditBranchDto]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "editBranch", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given branch.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The branch has been successfully deleted.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The branch not found.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "deleteBranch", null);
__decorate([
    (0, common_1.Post)('activate'),
    (0, swagger_1.ApiOperation)({ summary: 'Activate the branches feature.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The branches feature has been successfully activated.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BranchesController.prototype, "activateBranches", null);
__decorate([
    (0, common_1.Put)(':id/mark-as-primary'),
    (0, swagger_1.ApiOperation)({ summary: 'Mark the given branch as primary.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The branch has been successfully marked as primary.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BranchResponse_dto_1.BranchResponseDto),
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The branch not found.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BranchesController.prototype, "markBranchAsPrimary", null);
exports.BranchesController = BranchesController = __decorate([
    (0, common_1.Controller)('branches'),
    (0, swagger_1.ApiTags)('Branches'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.Branches),
    (0, swagger_1.ApiExtraModels)(BranchResponse_dto_1.BranchResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [BranchesApplication_service_1.BranchesApplication])
], BranchesController);
//# sourceMappingURL=Branches.controller.js.map