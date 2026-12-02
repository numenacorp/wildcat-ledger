"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EEModule = void 0;
const common_1 = require("@nestjs/common");
const AuditLogs_module_1 = require("./AuditLogs/AuditLogs.module");
const BillLandedCosts_module_1 = require("./BillLandedCosts/BillLandedCosts.module");
const RecurringJournals_module_1 = require("./RecurringJournals/RecurringJournals.module");
let EEModule = class EEModule {
};
exports.EEModule = EEModule;
exports.EEModule = EEModule = __decorate([
    (0, common_1.Module)({
        imports: [AuditLogs_module_1.AuditLogsModule, BillLandedCosts_module_1.BillLandedCostsModule, RecurringJournals_module_1.RecurringJournalsModule],
        exports: [AuditLogs_module_1.AuditLogsModule, BillLandedCosts_module_1.BillLandedCostsModule, RecurringJournals_module_1.RecurringJournalsModule],
    })
], EEModule);
//# sourceMappingURL=EE.module.js.map