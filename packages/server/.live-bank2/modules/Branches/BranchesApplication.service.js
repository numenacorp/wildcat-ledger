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
exports.BranchesApplication = void 0;
const ActivateBranchesFeature_service_1 = require("./commands/ActivateBranchesFeature.service");
const CreateBranch_service_1 = require("./commands/CreateBranch.service");
const DeleteBranch_service_1 = require("./commands/DeleteBranch.service");
const EditBranch_service_1 = require("./commands/EditBranch.service");
const GetBranch_service_1 = require("./queries/GetBranch.service");
const GetBranches_service_1 = require("./queries/GetBranches.service");
const MarkBranchAsPrimary_service_1 = require("./commands/MarkBranchAsPrimary.service");
const common_1 = require("@nestjs/common");
let BranchesApplication = class BranchesApplication {
    constructor(createBranchService, editBranchService, deleteBranchService, getBranchService, getBranchesService, activateBranchesService, markBranchAsPrimaryService) {
        this.createBranchService = createBranchService;
        this.editBranchService = editBranchService;
        this.deleteBranchService = deleteBranchService;
        this.getBranchService = getBranchService;
        this.getBranchesService = getBranchesService;
        this.activateBranchesService = activateBranchesService;
        this.markBranchAsPrimaryService = markBranchAsPrimaryService;
        this.getBranches = () => {
            return this.getBranchesService.getBranches();
        };
        this.getBranch = (branchId) => {
            return this.getBranchService.getBranch(branchId);
        };
        this.createBranch = (createBranchDTO) => {
            return this.createBranchService.createBranch(createBranchDTO);
        };
        this.editBranch = (branchId, editBranchDTO) => {
            return this.editBranchService.editBranch(branchId, editBranchDTO);
        };
        this.deleteBranch = (branchId) => {
            return this.deleteBranchService.deleteBranch(branchId);
        };
        this.activateBranches = () => {
            return this.activateBranchesService.activateBranches();
        };
        this.markBranchAsPrimary = async (branchId) => {
            return this.markBranchAsPrimaryService.markAsPrimary(branchId);
        };
    }
};
exports.BranchesApplication = BranchesApplication;
exports.BranchesApplication = BranchesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateBranch_service_1.CreateBranchService,
        EditBranch_service_1.EditBranchService,
        DeleteBranch_service_1.DeleteBranchService,
        GetBranch_service_1.GetBranchService,
        GetBranches_service_1.GetBranchesService,
        ActivateBranchesFeature_service_1.ActivateBranches,
        MarkBranchAsPrimary_service_1.MarkBranchAsPrimaryService])
], BranchesApplication);
//# sourceMappingURL=BranchesApplication.service.js.map