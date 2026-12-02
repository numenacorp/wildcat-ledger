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
exports.DeleteWorkspaceProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const Workspaces_types_1 = require("../Workspaces.types");
const DeleteWorkspace_service_1 = require("../commands/DeleteWorkspace.service");
let DeleteWorkspaceProcessor = class DeleteWorkspaceProcessor extends bullmq_1.WorkerHost {
    constructor(deleteWorkspaceService, clsService) {
        super();
        this.deleteWorkspaceService = deleteWorkspaceService;
        this.clsService = clsService;
    }
    async process(job) {
        console.log('Processing workspace deletion job:', job.id);
        this.clsService.set('organizationId', job.data.organizationId);
        this.clsService.set('userId', job.data.userId);
        try {
            await this.deleteWorkspaceService.deleteWorkspace(job.data.userId, job.data.organizationId);
            console.log('Workspace deletion completed successfully:', job.id);
        }
        catch (error) {
            console.error('Error processing workspace deletion job:', error);
            throw error;
        }
    }
};
exports.DeleteWorkspaceProcessor = DeleteWorkspaceProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], DeleteWorkspaceProcessor.prototype, "process", null);
exports.DeleteWorkspaceProcessor = DeleteWorkspaceProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: Workspaces_types_1.DeleteWorkspaceQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [DeleteWorkspace_service_1.DeleteWorkspaceService,
        nestjs_cls_1.ClsService])
], DeleteWorkspaceProcessor);
//# sourceMappingURL=DeleteWorkspace.processor.js.map