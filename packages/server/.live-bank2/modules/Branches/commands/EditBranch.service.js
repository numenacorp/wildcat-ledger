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
exports.EditBranchService = void 0;
const common_1 = require("@nestjs/common");
const Branch_model_1 = require("../models/Branch.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let EditBranchService = class EditBranchService {
    constructor(branchModel, uow, eventPublisher) {
        this.branchModel = branchModel;
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.editBranch = async (branchId, editBranchDTO) => {
            const oldBranch = await this.branchModel()
                .query()
                .findById(branchId)
                .throwIfNotFound();
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.warehouse.onEdit, {
                    oldBranch,
                    trx,
                });
                const branch = await this.branchModel()
                    .query()
                    .patchAndFetchById(branchId, {
                    ...editBranchDTO,
                });
                await this.eventPublisher.emitAsync(events_1.events.warehouse.onEdited, {
                    oldBranch,
                    branch,
                    trx,
                });
                return branch;
            });
        };
    }
};
exports.EditBranchService = EditBranchService;
exports.EditBranchService = EditBranchService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Branch_model_1.Branch.name)),
    __metadata("design:paramtypes", [Function, UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2])
], EditBranchService);
//# sourceMappingURL=EditBranch.service.js.map