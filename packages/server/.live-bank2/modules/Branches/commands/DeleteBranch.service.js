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
exports.DeleteBranchService = void 0;
const common_1 = require("@nestjs/common");
const BranchCommandValidator_service_1 = require("./BranchCommandValidator.service");
const constants_1 = require("../constants");
const Branch_model_1 = require("../models/Branch.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let DeleteBranchService = class DeleteBranchService {
    constructor(branchModel, uow, eventPublisher, validator) {
        this.branchModel = branchModel;
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.validator = validator;
        this.authorize = async (branchId) => {
            await this.validator.validateBranchNotOnlyWarehouse(branchId);
        };
        this.deleteBranch = async (branchId) => {
            const oldBranch = await this.branchModel()
                .query()
                .findById(branchId)
                .throwIfNotFound();
            await this.authorize(branchId);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.warehouse.onEdit, {
                    oldBranch,
                    trx,
                });
                await this.branchModel().query().findById(branchId).deleteIfNoRelations({
                    type: constants_1.ERRORS.BRANCH_HAS_ASSOCIATED_TRANSACTIONS,
                    message: 'Branch has associated transactions',
                });
                await this.eventPublisher.emitAsync(events_1.events.warehouse.onEdited, {
                    oldBranch,
                    trx,
                });
            });
        };
    }
};
exports.DeleteBranchService = DeleteBranchService;
exports.DeleteBranchService = DeleteBranchService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Branch_model_1.Branch.name)),
    __metadata("design:paramtypes", [Function, UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        BranchCommandValidator_service_1.BranchCommandValidator])
], DeleteBranchService);
//# sourceMappingURL=DeleteBranch.service.js.map