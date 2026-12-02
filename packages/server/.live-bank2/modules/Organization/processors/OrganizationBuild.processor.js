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
exports.OrganizationBuildProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const bullmq_2 = require("bullmq");
const nestjs_cls_1 = require("nestjs-cls");
const Organization_types_1 = require("../Organization.types");
const BuildOrganization_service_1 = require("../commands/BuildOrganization.service");
let OrganizationBuildProcessor = class OrganizationBuildProcessor extends bullmq_1.WorkerHost {
    constructor(organizationBuildService, clsService) {
        super();
        this.organizationBuildService = organizationBuildService;
        this.clsService = clsService;
    }
    async process(job) {
        console.log('Processing organization build job:', job.id);
        this.clsService.set('organizationId', job.data.organizationId);
        this.clsService.set('userId', job.data.userId);
        await this.organizationBuildService.markAsBuilding(job.id);
        try {
            await this.organizationBuildService.build(job.data.buildDto);
        }
        catch (e) {
            await this.organizationBuildService.revertBuildRunJob();
            console.error('Error processing organization build job:', e);
            throw e;
        }
    }
};
exports.OrganizationBuildProcessor = OrganizationBuildProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], OrganizationBuildProcessor.prototype, "process", null);
exports.OrganizationBuildProcessor = OrganizationBuildProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: Organization_types_1.OrganizationBuildQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [BuildOrganization_service_1.BuildOrganizationService,
        nestjs_cls_1.ClsService])
], OrganizationBuildProcessor);
//# sourceMappingURL=OrganizationBuild.processor.js.map