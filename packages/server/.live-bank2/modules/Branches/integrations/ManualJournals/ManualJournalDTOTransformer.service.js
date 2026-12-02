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
exports.ManualJournalBranchesDTOTransformer = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const BranchesSettings_1 = require("../../BranchesSettings");
let ManualJournalBranchesDTOTransformer = class ManualJournalBranchesDTOTransformer {
    constructor(branchesSettings) {
        this.branchesSettings = branchesSettings;
        this.excludeDTOBranchIdWhenInactive = async (DTO) => {
            const isActive = await this.branchesSettings.isMultiBranchesActive();
            if (isActive) {
                return DTO;
            }
            return {
                ...DTO,
                entries: DTO.entries.map((e) => (0, lodash_1.omit)(e, ['branchId'])),
            };
        };
        this.transformDTO = async (DTO) => {
            return this.excludeDTOBranchIdWhenInactive(DTO);
        };
    }
};
exports.ManualJournalBranchesDTOTransformer = ManualJournalBranchesDTOTransformer;
exports.ManualJournalBranchesDTOTransformer = ManualJournalBranchesDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)()),
    __metadata("design:paramtypes", [BranchesSettings_1.BranchesSettingsService])
], ManualJournalBranchesDTOTransformer);
//# sourceMappingURL=ManualJournalDTOTransformer.service.js.map