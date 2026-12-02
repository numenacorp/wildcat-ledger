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
exports.GetBuildOrganizationBuildJob = void 0;
const bullmq_1 = require("bullmq");
const common_1 = require("@nestjs/common");
const bullmq_2 = require("@nestjs/bullmq");
const Organization_types_1 = require("../Organization.types");
const ServiceError_1 = require("../../Items/ServiceError");
let GetBuildOrganizationBuildJob = class GetBuildOrganizationBuildJob {
    constructor(organizationBuildQueue) {
        this.organizationBuildQueue = organizationBuildQueue;
    }
    async getJobDetails(jobId) {
        const job = await this.organizationBuildQueue.getJob(jobId);
        if (!job) {
            throw new ServiceError_1.ServiceError('Job not found', 'JOB.NOT_FOUND');
        }
        const state = await job.getState();
        return {
            id: job.id,
            state,
            progress: job.progress,
            isCompleted: state === 'completed',
            isRunning: state === 'active',
            isWaiting: state === 'waiting' || state === 'waiting-children',
            isFailed: state === 'failed',
        };
    }
};
exports.GetBuildOrganizationBuildJob = GetBuildOrganizationBuildJob;
exports.GetBuildOrganizationBuildJob = GetBuildOrganizationBuildJob = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_2.InjectQueue)(Organization_types_1.OrganizationBuildQueue)),
    __metadata("design:paramtypes", [bullmq_1.Queue])
], GetBuildOrganizationBuildJob);
//# sourceMappingURL=GetBuildOrganizationJob.service.js.map