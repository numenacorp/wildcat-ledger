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
exports.BranchCommandValidator = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const Branch_model_1 = require("../models/Branch.model");
const ServiceError_1 = require("../../Items/ServiceError");
let BranchCommandValidator = class BranchCommandValidator {
    constructor(branchModel) {
        this.branchModel = branchModel;
        this.validateBranchNotOnlyWarehouse = async (branchId) => {
            const warehouses = await this.branchModel()
                .query()
                .whereNot('id', branchId);
            if (warehouses.length === 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.COULD_NOT_DELETE_ONLY_BRANCH);
            }
        };
        this.validateBranchCodeUnique = async (code, exceptBranchId) => {
            const branch = await this.branchModel()
                .query()
                .onBuild((query) => {
                query.select(['id']);
                query.where('code', code);
                if (exceptBranchId) {
                    query.whereNot('id', exceptBranchId);
                }
            })
                .first();
            if (branch) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.BRANCH_CODE_NOT_UNIQUE);
            }
        };
    }
};
exports.BranchCommandValidator = BranchCommandValidator;
exports.BranchCommandValidator = BranchCommandValidator = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Branch_model_1.Branch.name)),
    __metadata("design:paramtypes", [Function])
], BranchCommandValidator);
//# sourceMappingURL=BranchCommandValidator.service.js.map