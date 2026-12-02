"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualJournalBranchesValidator = void 0;
const constants_1 = require("./constants");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../../Items/ServiceError");
let ManualJournalBranchesValidator = class ManualJournalBranchesValidator {
    constructor() {
        this.validateEntriesHasBranchId = async (manualJournalDTO) => {
            const hasNoIdEntries = manualJournalDTO.entries.filter((entry) => !entry.branchId && !manualJournalDTO.branchId);
            if (hasNoIdEntries.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.MANUAL_JOURNAL_ENTRIES_HAVE_NO_BRANCH_ID);
            }
        };
    }
};
exports.ManualJournalBranchesValidator = ManualJournalBranchesValidator;
exports.ManualJournalBranchesValidator = ManualJournalBranchesValidator = __decorate([
    (0, common_1.Injectable)()
], ManualJournalBranchesValidator);
//# sourceMappingURL=ManualJournalsBranchesValidator.js.map