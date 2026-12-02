"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionLandedCostEntriesService = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const transform_to_key_1 = require("../../../utils/transform-to-key");
const ERRORS = {
    ENTRIES_ALLOCATED_COST_COULD_NOT_DELETED: 'ENTRIES_ALLOCATED_COST_COULD_NOT_DELETED',
    LOCATED_COST_ENTRIES_SHOULD_BIGGE_THAN_NEW_ENTRIES: 'LOCATED_COST_ENTRIES_SHOULD_BIGGE_THAN_NEW_ENTRIES',
};
let TransactionLandedCostEntriesService = class TransactionLandedCostEntriesService {
    getLandedCostEntriesDeleted(oldCommonEntries, newCommonEntriesDTO) {
        const newBillEntriesById = (0, transform_to_key_1.transformToMap)(newCommonEntriesDTO, 'id');
        return oldCommonEntries.filter((entry) => {
            const newEntry = newBillEntriesById.get(entry.id);
            if (entry.allocatedCostAmount > 0 && typeof newEntry === 'undefined') {
                return true;
            }
            return false;
        });
    }
    validateLandedCostEntriesNotDeleted(oldCommonEntries, newCommonEntriesDTO) {
        const entriesDeleted = this.getLandedCostEntriesDeleted(oldCommonEntries, newCommonEntriesDTO);
        if (entriesDeleted.length > 0) {
            throw new ServiceError_1.ServiceError(ERRORS.ENTRIES_ALLOCATED_COST_COULD_NOT_DELETED);
        }
    }
    validateLocatedCostEntriesSmallerThanNewEntries(oldCommonEntries, newCommonEntriesDTO) {
        const oldBillEntriesById = (0, transform_to_key_1.transformToMap)(oldCommonEntries, 'id');
        newCommonEntriesDTO.forEach((entry) => {
            const oldEntry = oldBillEntriesById.get(entry.id);
            if (oldEntry && oldEntry.allocatedCostAmount > entry.amount) {
                throw new ServiceError_1.ServiceError(ERRORS.LOCATED_COST_ENTRIES_SHOULD_BIGGE_THAN_NEW_ENTRIES);
            }
        });
    }
};
exports.TransactionLandedCostEntriesService = TransactionLandedCostEntriesService;
exports.TransactionLandedCostEntriesService = TransactionLandedCostEntriesService = __decorate([
    (0, common_1.Injectable)()
], TransactionLandedCostEntriesService);
//# sourceMappingURL=TransactionLandedCostEntries.service.js.map