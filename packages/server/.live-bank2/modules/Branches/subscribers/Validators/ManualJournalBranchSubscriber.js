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
exports.ManualJournalBranchValidateSubscriber = void 0;
const ManualJournalsBranchesValidator_1 = require("../../integrations/ManualJournals/ManualJournalsBranchesValidator");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../../common/events/events");
const Features_1 = require("../../../../common/types/Features");
const FeaturesManager_1 = require("../../../Features/FeaturesManager");
let ManualJournalBranchValidateSubscriber = class ManualJournalBranchValidateSubscriber {
    constructor(validateManualJournalBranch, featuresManager) {
        this.validateManualJournalBranch = validateManualJournalBranch;
        this.featuresManager = featuresManager;
    }
    async validateBranchExistanceOnBillCreating({ manualJournalDTO, }) {
        const isAccessible = await this.featuresManager.accessible(Features_1.Features.BRANCHES);
        if (!isAccessible)
            return;
        await this.validateManualJournalBranch.validateEntriesHasBranchId(manualJournalDTO);
    }
    async validateBranchExistanceOnBillEditing({ manualJournalDTO, }) {
        const isAccessible = await this.featuresManager.accessible(Features_1.Features.BRANCHES);
        if (!isAccessible)
            return;
        await this.validateManualJournalBranch.validateEntriesHasBranchId(manualJournalDTO);
    }
};
exports.ManualJournalBranchValidateSubscriber = ManualJournalBranchValidateSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onCreating),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManualJournalBranchValidateSubscriber.prototype, "validateBranchExistanceOnBillCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.manualJournals.onEditing),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManualJournalBranchValidateSubscriber.prototype, "validateBranchExistanceOnBillEditing", null);
exports.ManualJournalBranchValidateSubscriber = ManualJournalBranchValidateSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ManualJournalsBranchesValidator_1.ManualJournalBranchesValidator,
        FeaturesManager_1.FeaturesManager])
], ManualJournalBranchValidateSubscriber);
//# sourceMappingURL=ManualJournalBranchSubscriber.js.map